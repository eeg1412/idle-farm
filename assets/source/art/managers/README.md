# 管理员横幅素材

| 路径 | 来源与发布规格 |
| --- | --- |
| `backgrounds/<职位>.png` | 各职位新绘的独立像素场景，导出 960×320 WebP |
| `actions.png` | 新绘透明图标表，左上为资料，右上为送礼，左下为切换形象，右下为领取回礼。单个图标导出 64×64 WebP |
| [全身立绘](../../../../docs/Pixel-Characters-Complete-Pack/立绘/) | 01–14 按角色分目录保存男女四表情原画，15 保存夜班代工机器人双人全身原稿。原有 22 套人物按固定胸口高度和四种表情的透明边界，导出 461–512×289 WebP。尺寸和面部锚点写入 `src/content/manager-portraits.json` |

运行 `python3 scripts/export-manager-art.py` 重新导出至 `public/art/managers/`。生成新背景时使用约 3∶1 的满幅原画，中心偏左安排场所特征，右半边降低反差给对白留空间。画面使用清晰像素边缘、暖色自然光和田园材质，保留每个场所自己的色调。原画中只绘制环境。

加工女管理员本轮完整重绘为一手握拳、另一手持卷工图。四张内置绘图源、真实提示词与工具来源位于 `processing-tools-2026-11-25/`，完整交付映射见该目录的 `delivery.json`；`active-sources.json` 选择四张握拳版本。`node scripts/export-processing-tools.mjs` 按共同透明列裁切生成四张候选WebP及本地审图证据，不拼接角色。页面规格为503×289、nearest缩半、WebP质量88／Alpha100，保留原语义脸位233。对照参考按 `original-reference.json` 的固定Git提交读入内存，不另存旧图备份。证据图仅本地保存，由审图报告及JSON记录路径与sha256。

| 职位 | 画面要素 |
| --- | --- |
| `tasks` | 庄园小径、空白纸签、木制布告栏 |
| `estate` | 庄园宅邸、庭院与树篱 |
| `livestock` | 畜棚、草垛、围栏与羊 |
| `field` | 麦垄、菜地、稻草人与农舍 |
| `mine` | 岩壁、木梁矿口、矿轨与提灯 |
| `fish` | 渔塘、近海岸线、木码头 |
| `processing` | 木齿轮磨坊、磨石与谷物袋 |
| `refining` | 铜管、熔炉、模具与金属锭 |
| `warehouse` | 仓木、货架、箱子与仓门 |
| `research` | 书架、手稿、标本瓶与放大镜 |
| `merchant` | 路边条纹棚、货车、布卷与铜秤 |
