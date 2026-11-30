# 行脚商帐篷与角色雨衣

发布从 GitHub `development` 的 `e1b3210f` 开始。任务范围是庄园地图上的行脚商夜间活动与角色着装。

- 黄昏行脚商从车后取包，搬到推车右侧草地。铺地布、立支架、展开外帐，打开门帘，低身入内后合上门帘。清晨走出帐篷，拆收并把帆布和支架搬回车后。
- 为 12 个角色岗位的男女角色制作 24 套连帽雨衣。人物离开建筑进入雨中时使用雨衣模型，回到室内或雨停后恢复常服。雨衣使用原角色面部、靴子及站立、行走和伸手动作。
- 移除旧睡袋模型和专用动作，用 Ink Studio 重导行脚商常服 GLB。

| 任务 | 文件所有者 | 成果物 |
| --- | --- | --- |
| 帐篷造型和动件 | cart_tent | `src/view/estate-merchant-tent.js` |
| 行脚商路线和帐篷动画 | cart_tent_roaming | `src/view/estate-manager-roaming.js` |
| 24 套 3D 雨衣 | outdoor_raincoats | `src/view/estate-manager-raincoat.js` |
| 天气接入、旧资产清理、文档、构建及发布 | 主代理 | `estate-map.js`、两个行脚商 GLB 和导出脚本 |

本任务的各子任务在新检出的分支上实施。代理上下文沿用同一目标的前置接口交接。
