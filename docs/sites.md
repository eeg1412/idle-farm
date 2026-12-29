# Sites 发布

GPT 每次发布或更新 ChatGPT Sites 必须从当次仓库源码执行 `npm run build-dev`，并上传该次构建生成的 `dist/`。该产物提供[开发测试工具和独立开发存档](development.md#开发测试模式)。[Cloudflare Pages 正式发布](cloudflare.md)使用 `npm run build`。

1. 复用既有 Sites 项目时，保留 `.openai/hosting.json` 的 `project_id` 和 `static.directory: dist`。首次创建项目时，登记 Sites 返回的 `project_id`。
2. 在同一源码版本运行 `npm ci` 和 `npm run build-dev`。验证获用户授权时，在构建前执行 `npm run check`。`build-dev` 依次生成资源清单、运行 Vite、处理离线发布。产物包括带 `<meta name="idle-farm-build">` 的 `dist/index.html`、`dist/sw.js`、`dist/_headers`，以及 `dist/art/`、`dist/ui-icons/`、`dist/wiki/icons/` 中使用 `name-<8位哈希>.webp` 发布名的图片。[性能规约 §6](performance.md#6-构建与发布scriptsbuild-offlinemjs)
3. 用 Sites 源码流程提交同一版本并发布其 `dist/`。在用户授权验证时，通过真实地址检查首屏、开发测试入口、开发存档、横竖屏和断网重开。
4. 公开发布时将 Sites 访问范围设为公开。访问验证使用未登录浏览器。
 
## 缓存头与部署依赖

`public/_headers` 按 Cloudflare Pages 语法设置缓存头，随构建复制为 `dist/_headers`，不入资源清单、不进入 Service Worker 预缓存：

| 路径 | Cache-Control |
| --- | --- |
| `/`、`/index.html` | `no-store` |
| `/sw.js`、`/manifest.webmanifest` | `no-cache` |
| `/assets/*`、`/art/*`、`/ui-icons/*`、`/wiki/icons/*`、`/manor-owner/*` | `public, max-age=31536000, immutable` |
| `/icons/*`、`/favicon.ico` | `public, max-age=3600` |

`/assets/*` 为 Vite 带哈希的 JS／CSS；`/art/*`、`/ui-icons/*`、`/wiki/icons/*`、`/manor-owner/*` 下发布的文件均带内容哈希，内容变化即换名，所以可长期缓存。`/icons/*` 与 `/favicon.ico` 为固定名，只短缓存。

`/sw.js` 必须不被 CDN 长期缓存。已打开的旧页面通过 `registration.update()` 请求的是 `sw.js?v=<旧缓存名>`；源站对任意 `?v=` 都返回当前 `sw.js`，只有该地址不被边缘缓存时旧页面才能发现新版。若域名缓存规则按一年缓存该地址，旧页面在刷新前无法发现更新；新加载的页面注册新的 `?v=`，不受影响。

部署前，部署者须在 Cloudflare 后台核对正式域名的缓存规则：规则不覆盖 `_headers`，不缓存 HTML，不缓存 `sw.js`（含带 `?v=` 的请求）。首次上线带哈希文件名的版本时，每位玩家会收到一次更新提示并重新下载已访问的图片；之后只下载内容变化的文件。

待确认：
- 正式域名当前的 Cloudflare 缓存规则是否覆盖 `_headers`、是否缓存 `sw.js` 与 HTML（需部署者在后台核对）。
- 发布目标若不是 Cloudflare Pages，`_headers` 是否生效（需确认实际托管平台的缓存头配置方式）。
- 上线后以真实地址检查 `sw.js?v=` 的响应头、首页 meta 与一次完整更新流程（未验证，需用户授权）。

前端资源随构建分发。ChatGPT Sites 的经营记录使用站点浏览器的 IndexedDB 数据库 `idle-farm-v7-development`。此前正式构建的存档仍在同一源的 `idle-farm-v7` 数据库中。站点域名变化会使用另一份浏览器存档空间。

官方参考：[创建 Site](https://learn.chatgpt.com/docs/sites/creating-a-site)、[发布和分享](https://learn.chatgpt.com/docs/sites/publishing-and-sharing)。
