# Cloudflare Pages 发布

`npm run publish:cloudflare` 使用 Wrangler 将已构建的 `dist/` 直接上传到 Cloudflare Pages，入口位于根目录 `package.json`：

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

玩家存档仍保存在访问站点的浏览器 IndexedDB 中；更换域名或使用预览地址会使用另一份浏览器存档空间。

本次仅制作发布入口与说明，未执行登录、创建远端项目、上传或部署，也未运行构建、测试、预览及其他运行验证。
