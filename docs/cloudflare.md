# Cloudflare Pages 发布

`npm run publish:cloudflare` 使用 Wrangler 将已构建的 `dist/` 和根目录的 `functions/`（[云存档](#云存档)接口）上传到 Cloudflare Pages，入口位于根目录 `package.json`：

```sh
npx wrangler pages deploy ./dist --project-name idle-farm
```

该入口参考 `D:/myProject/pangya/pangya-web/package.json` 的 `publish:cloudflare`，同样只发布现有产物，不自动运行构建或测试。参考项目的 `docs/development/publishing.md` 也明确记载这一行为。本项目的账号、项目和域名独立配置，既有 [Sites 发布](sites.md)仍可使用。

## 首次配置

1. 使用自己的 Cloudflare 账号准备一个 Pages Direct Upload 项目，名称为 `idle-farm`。若已有项目使用其他名称，将根目录 `package.json` 这条指令中的 `--project-name idle-farm` 改为实际项目名。这里的默认名称不表示远端项目已经创建或名称一定可用。
2. 在创建 Pages 项目时设置生产分支，后续发布使用该项目的分支配置。具体步骤见 [Cloudflare Direct Upload 官方说明](https://developers.cloudflare.com/pages/get-started/direct-upload/)。
3. 在本机通过 `npx wrangler login` 登录自己的账号；无人值守环境可改用下面的环境变量认证。

仓库沿用参考项目的 `npx wrangler` 方式，不新增 Wrangler 依赖或修改锁文件。本机尚无可用 Wrangler 时，`npx` 可能提示下载，执行发布时需要网络。仓库未固定 Wrangler 版本。

## 环境变量认证

在终端或 CI 的秘密配置中设置以下变量，由 Wrangler 使用：

| 变量 | 内容 |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | 目标 Pages 项目所属账号 ID |
| `CLOUDFLARE_API_TOKEN` | 对目标账号拥有 `Account → Cloudflare Pages → Edit` 权限的 API Token |

变量名称及权限见 [Cloudflare 的 CI 上传说明](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)和 [Wrangler 环境变量](https://developers.cloudflare.com/workers/wrangler/system-environment-variables/)。凭据仅用于发布工具，不使用 `VITE_` 前缀，不写入源码或 `public/`。

## 发布

在项目根目录、依赖已安装且账号和项目配置完成后运行：

```sh
npm run build
npm run publish:cloudflare
```

每次正式发布前运行 `npm run build` 生成当前源码的正式版 `dist/`。该命令依次生成资源清单、运行 Vite 并处理离线缓存。`npm run publish:cloudflare` 上传磁盘上当前的 `dist/`。素材检查使用独立的 `npm run art:check` 命令。

可以通过 npm 追加 Wrangler 参数。例如显式指定分支（将 `main` 换成该 Pages 项目实际的生产分支）：

```sh
npm run publish:cloudflare -- --branch main
```

分支参数也可用于预览部署，详见 [Wrangler Pages 命令](https://developers.cloudflare.com/workers/wrangler/commands/pages/#pages-deploy)。是否进入生产环境以远端项目的生产分支为准；此指令不绑定自定义域名。

## 缺失路径

`public/404.html` 随构建以原名复制为 `dist/404.html`。产物根目录含 `404.html` 时，Cloudflare Pages 对不存在的路径返回 404 状态和该页，不回退到 `index.html`；缺失的 `/assets/*.js` 等脚本请求因此得到 404，不会以 200 返回首页 HTML。该页不含玩家可见文字，不引用脚本、样式或图片，带 `noindex` 并立即跳转到 `/`。游戏路由使用 hash（如 `/#/settings`），路径固定为 `/`，不受影响。404 响应是否仍套用 `_headers` 中 `/assets/*`、`/art/*` 等路径的一年 `immutable` 缓存头：待确认，需在发布后检查缺失资源的响应头。

本机存档保存在访问站点的浏览器 IndexedDB 中；更换域名或使用预览地址会使用另一份浏览器存档空间。启用[云存档](#云存档)并在两个地址输入同一个同步码后，两处使用同一份云端存档；未启用时，存档只保存在浏览器中。

## 云存档

规则与接口见[云存档式样](tasks/2026-12-28-cloud-save.md)。接口由 Pages Functions 提供，存档保存在 D1：

| 文件 | 内容 |
| --- | --- |
| `functions/api/[[path]].js` | `/api/*` 的唯一路由：跨域、停用开关和错误响应 |
| `functions/_lib/*.js` | 帧格式、校验和 D1 读写。Pages 只为导出 `onRequest` 系列函数的脚本生成路由，这些文件不产生路由 |
| `functions/schema.sql` | 建表语句，不产生路由，不随站点公开 |

仓库不含 Wrangler 配置文件，绑定、变量和密钥全部在 Cloudflare 控制台设置。[Wrangler 配置文件一旦启用就成为唯一来源](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)，控制台中的同名字段变为只读。

### 创建数据库

在项目根目录执行，数据库名 `idle-farm-saves` 可替换：

```sh
npx wrangler d1 create idle-farm-saves
npx wrangler d1 execute idle-farm-saves --remote --file ./functions/schema.sql
```

- Wrangler 询问是否把绑定写入配置文件时选择否。
- 建表语句可重复执行，已有数据不变。
- 使用 `CLOUDFLARE_API_TOKEN` 认证时，该 Token 另需 `Account → D1 → Edit` 权限。

### 绑定、变量与密钥

在 Cloudflare 控制台打开 Pages 项目的 **Settings**，对 Production 环境设置：

| 位置 | 名称 | 值 |
| --- | --- | --- |
| Bindings → D1 database | `DB` | 上一步创建的数据库 |
| Variables and Secrets | `CLOUD_SAVE_ENABLED` | `1` 开启；其他值或未设置时所有接口返回 503 `disabled` |
| Variables and Secrets | `ALLOWED_ORIGINS` | 允许的完整来源，用逗号分隔，例如 `https://a.example.com,https://b.example.com` |
| Variables and Secrets | `PROXY_AUTH_HEADER` | CDN 验证请求头的名称 |
| Variables and Secrets，类型为 Secret（Encrypt） | `PROXY_AUTH_VALUE` | CDN 验证请求头的值 |
| Variables and Secrets | `PROXY_IP_HEADER` | CDN 传递玩家 IP 的请求头名称，例如 `X-Forwarded-For`。含多个 IP 时取第一个。未设置时，经 CDN 的请求不按 IP 限制创建 |
| Variables and Secrets | `CREATE_LIMIT_PER_IP` | 每个 IP 每天的创建上限，默认 20；`0` 为不按 IP 限制 |

`ALLOWED_ORIGINS` 的要求：

- 每项包含协议和域名，端口不是默认值时包含端口，末尾不带 `/`。逐字比较，不支持通配符。
- 必须包含经 CDN 访问的域名。CDN 回源后，Functions 收到的地址是 Pages 的域名，与浏览器发送的 `Origin` 不同，未列入时返回 403 `origin-denied`。
- 直接使用 Pages 的域名为同源，不要求列入。

Preview 环境的绑定和变量单独设置。未设置时，预览地址的接口返回 503 `disabled`。

修改绑定、变量或密钥后，重新执行 `npm run publish:cloudflare`，不需要重新构建。`PROXY_AUTH_VALUE` 不写入源码、文档、`.env` 文件或带 `VITE_` 前缀的变量。

### CDN 设置

经 CDN 回源到 Pages 的域名必须满足[式样的 CDN 要求](tasks/2026-12-28-cloud-save.md#cdn-要求)：

1. `/api/*` 不缓存、直接回源，优先级高于全站缓存规则。
2. 转发 `POST` 与 `OPTIONS`，原样保留请求体、`Authorization`、`Origin`、`Content-Type` 和跨域响应头。
3. 请求体上限不低于 2 MB，回源超时不低于 15 秒。
4. 回源时发送验证请求头和玩家 IP 请求头，两者均覆盖客户端自带的同名请求头。使用 `X-Forwarded-For` 时，玩家 IP 必须是第一个。CDN 只追加、不覆盖时，客户端能伪造第一个 IP 绕过单个 IP 的创建上限，全站每天 500 份的上限仍然有效。
5. 日志不记录 `Authorization` 和验证请求头。

### 前端构建变量

| 变量 | 值 |
| --- | --- |
| `VITE_CLOUD_SAVE` | `1` 开启；未设置或其他值时，游戏内没有云存档入口，不发请求 |
| `VITE_CLOUD_SAVE_API` | 接口根地址，例如 `https://a.example.com`。未设置时使用当前域名。CDN 不能转发 `/api` 时设为直接使用 Pages 的域名 |

两项在构建时读取，写入根目录 `.env.local`（已被 `.gitignore` 忽略）或构建终端的环境变量。修改后必须重新构建。

```sh
VITE_CLOUD_SAVE=1
```

### 发布步骤

1. 完成数据库、绑定、变量、密钥和 CDN 设置。
2. 设置前端构建变量，执行 `npm run build`。
3. 在项目根目录执行 `npm run publish:cloudflare`。Wrangler 从执行命令的目录读取 `functions/`；[控制台拖放上传不编译 `functions/`](https://developers.cloudflare.com/pages/get-started/direct-upload/)，不能用于发布云存档。
4. 按下表核对。

停用云存档时，把 `CLOUD_SAVE_ENABLED` 改为 `0` 并执行第 3 步。已有云端存档保留在 D1 中。

### 测试项目

测试使用独立的 Pages 项目 `idle-farm-cloud-test` 和独立的 D1 数据库 `idle-farm-saves-test`，不读写正式项目。首次使用时：

1. 执行 `npx wrangler pages project create idle-farm-cloud-test --production-branch main`。
2. 按[创建数据库](#创建数据库)建立 `idle-farm-saves-test` 并执行建表语句。
3. 在测试项目的设置中绑定 `DB`，并设置 `CLOUD_SAVE_ENABLED` 为 `1`。直接使用测试项目的 Pages 域名时，不要求设置其他变量。

之后每次执行：

```sh
npm run publish:cloudflare:test
```

该命令以 `VITE_CLOUD_SAVE=1` 执行 `npm run build`，构建成功后把 `dist/` 和 `functions/` 发布到测试项目。根目录存在 Wrangler 配置文件时停止，不构建也不发布。

该命令会覆盖 `dist/`，产物开启了云存档。之后发布正式项目前，必须按正式环境的变量重新执行 `npm run build`。

### 发布后核对

| 项目 | 预期 |
| --- | --- |
| 部署详情中的 Functions 路由 | 只有 `/api/*`；打开首页和静态资源不增加 Functions 请求数 |
| 两个域名分别创建、上传、下载、删除 | 全部成功；同一同步码读到同一份存档 |
| 不在 `ALLOWED_ORIGINS` 的来源 | 403 `origin-denied` |
| 经 CDN 的 `/api/*` 响应头 | 含 `Cache-Control: no-store` 和 `Vary: Origin`，CDN 未标记缓存命中 |
| 经 CDN 创建存档后的 `create_limits` 表 | 不同玩家 IP 产生不同的行；全部玩家计入同一行时，验证请求头未生效 |
| Functions 的 CPU 时间 | 上传和下载均不超过免费版的 10 毫秒 |
| 相同 `uploadId` 的重复上传 | `version` 只增加一次 |

免费版每天 10 万次 Functions 请求、D1 每天写入 10 万行，UTC 0 点重置。额度用完后接口报错，本机存档照常使用。

以上配置、发布和核对项均未验证。

## 验证状态

本次仅制作发布入口与说明，未执行登录、创建远端项目、上传或部署，也未运行构建、测试、预览及其他运行验证。
