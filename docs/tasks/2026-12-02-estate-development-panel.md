# 开发地图测试面板

开发模式的大地图菜单图标左侧有测试图标，点击打开 HTML DOM 弹窗。入口由 `__DEV_TEST_MODE__` 控制，在 `npm run dev` 和 `npm run build-dev` 产物中启用，详见[开发测试模式](../development.md#开发测试模式)。

| 触发入口 | 适用条件 | 允许改变 | 结束状态与衔接 | 保留行为 | 交付证据 |
| --- | --- | --- | --- | --- | --- |
| 地图测试图标 | 开发服务、进入大地图 | 打开原生 HTML 测试面板 | 关闭后回到地图，释放焦点与输入 | 菜单位置、当前画布与地图视图 | `canvas-ui.js`、`estate-development-panel.js` |
| 五项管理员测试按钮 | 地图 3D 角色可用或正在加载 | 定位建筑，手动安排指定演出 | 当前站位或室内出发 → 走到指定工作点 → 动作与收势 → 回程并交还正常排程 | 正式随机排程、经济与存档 | `estate-map.js`、`estate-manager-roaming.js`、正式动作资源 |
| 发放开发测试资源 | 开发独立存档、确认后触发 | 调用现有开发发放操作 | 成功后按原事务保存并刷新余额 | 11 次点击入口与发放数值 | `grantDevelopmentTools` |
| 重置心愿（全员） | 开发独立存档、勾选修改确认后触发 | 将 `managerIds` 中每位角色的 `dailyGain` 和 `affinityRemainder` 置为 `0n` | 保存后按原条件显示当日心愿，可再次送礼，次日按各自新进度判定胶囊资格 | 心愿物品、累计好感、回礼余额、共享额度和统计不变 | `resetAllWishes` |
| 地图时钟切换 | 开发服务 | 切换现实时间与 60 秒一天 | 在当前页面替换地图时钟，保留路线与滚动位置 | 世界时钟和经营结算 | `toggleEstateDevelopmentPreview`、`estateDay` 参数 |

面板处理小屏余额和两个图标的排布、原生弹窗与画布的键盘输入隔离、等待模型加载、关闭弹窗后自动定位与可重复的动作衔接。正式构建排除测试入口与代码。

| 负责人 | 文件所有权与接口 |
| --- | --- |
| `dev_panel` | 新建 `src/view/estate-development-panel.js`，返回原生弹窗的 `open`、`close`、`destroy`，调用宿主回调。新建干净上下文。 |
| `dev_panel_canvas` | `src/view/canvas-ui.js` 的开发地图入口、状态和弹窗生命周期。新建干净上下文。 |
| `role_action_runtime` | `src/view/estate-map.js` 和 `src/view/estate-manager-roaming.js` 的手动播放桥接。复用同一角色动作接入的负责人和上下文。 |
| 主代理 | 构建隔离 `vite.config.js`、接入复核与文档。 |

本轮未获运行测试、预览、构建或推送授权。实际浏览器布局、交互和连续演出待验证。

源码接入已齐备。地图对话框在资源加载时显示准备状态，待播放请求就绪后关闭。测试回程寻找可按时到达的原日程停步点，找不到时走回室内接下一次原定出门。生产构建的排除规则登记在 `vite.config.js`。
