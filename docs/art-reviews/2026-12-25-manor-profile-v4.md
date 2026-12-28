# 庄园主资料与左上角庄园信息块 UI 审查报告（2026-12-25）

证据清单：[2026-12-25-manor-profile-v4.json](2026-12-25-manor-profile-v4.json)、[2026-12-25-manor-hud-v1.json](2026-12-25-manor-hud-v1.json)  
设计基准：`assets/source/ui-reviews/manor-owner/design-landscape.jpg`、`assets/source/ui-reviews/manor-owner/design-portrait.jpg`  
注：**全部审图截图与设计稿证据图仅本地保存**（位于 `assets/source/ui-reviews/`，由 `.gitignore` 忽略，不提交仓库）。

## 1. 覆盖视口与语言

- **完整视口**：`320×693`、`390×844`、`480×1040`、`667×375`、`844×390`、`1280×720`（全部 6 视口）。
- **语言**：`zh-CN`、`de-DE`（含长译文检查）。
- **技术指标**：`2026-12-25-manor-profile-v4` 共 108 张截图，`errors: 0`、`overflow: 0`；`2026-12-25-manor-hud-v1` 共 18 张截图，`errors: 0`、`overflow: 0`。

## 2. 各轮发现的问题与修正记录

| 轮次 | 发现的问题 | 根因与修改 |
| --- | --- | --- |
| v1 → v2 | 1) 3D 积木风格人仔「高兴」表情眉毛倾角偏反，视觉类似微蹙；2) 樱桃发卡、蝴蝶结发带、护目镜在 96×96 头饰缩略图中偏小；3) 双视图中 3D 底座略高于 2D 脚底 | 1) 修正 `src/harbor/figures/manor-owner/face.ts` 中 `happy` 眉毛 `browRz` 与上睫毛倾角符号；2) 更新 `scripts/export-manor-owner.mjs` 对 `headwear` 按实际非透明像素包围盒（trim + 16% 边距）居中生成 `96×96` 缩略图；3) 调整 `src/harbor/manor-owner-preview.ts` 的 `LOOK_Y` / `BASE_CAMERA_Y` 对齐双视图脚底 |
| v3 → v4 | 德语 `de-DE` 在 4 个窄视口下命中 4 条 `[i18n] text overflows its container at 25% size` 控制台警告（`Statur`、`Schuhe`） | 在 `src/view/manor-profile-modal.ts` 中将 7 个分类页签改为按 `CanvasTextMetrics` 实测文字宽度加权分配宽度并收窄页签左右内边距至 `2px`，彻底消除警告并提升德语可读性 |

## 3. 终审状态结论（v4 + manor-hud-v1）

| 状态 | 结论 | 对应截图（仅本地保存） | 核对要点 |
| --- | --- | --- | --- |
| 新玩家欢迎对白（`01-welcome`） | 通过 | `2026-12-25-manor-profile-v4/*-01-welcome.png` | 任务管理员欢迎加入并提示登记「庄园资料」，标红词与气泡排版符合上限 |
| 初次庄园资料设定（`02-first-setup`） | 通过 | `2026-12-25-manor-profile-v4/*-02-first-setup.png` | 无右上角关闭按钮、不可跳过；横屏双视图与竖屏 2D/3D 切换与设计稿一致；1:1 原尺寸 `470×1020` 像素立绘清晰完整 |
| 3D 积木风格预览 + 头饰网格 + 高兴表情（`03-setup-3d-headwear`） | 通过 | `2026-12-25-manor-profile-v4/*-03-setup-3d-headwear.png` | 3D 积木风格人仔高兴表情自然舒展、草帽与发型无穿模；「无」图标与 9 款头饰特写均清晰饱满 |
| 名字修改 `centerInput` 叠层（`04-edit-name`） | 通过 | `2026-12-25-manor-profile-v4/*-04-edit-name.png` | 复用现有 `centerInput` 居中叠在庄园资料弹窗之上，取消后返回原页不丢草稿 |
| 运行中横竖屏切换（`05-setup-rotated`） | 通过 | `2026-12-25-manor-profile-v4/*-05-setup-rotated.png` | 保留当前 3D 模式、头饰页签、高兴表情与名字，在 `693×320` 极矮横屏下仍零截断 |
| 完成后衔接阶段③任务教程（`06-post-setup-intro`） | 通过 | `2026-12-25-manor-profile-v4/*-06-post-setup-intro.png` | 确认提交落盘后无缝切入改写后的任务教程对白，无重复自我介绍 |
| 常态大地图左上角庄园信息块（`01-hud-map`） | 通过 | `2026-12-25-manor-hud-v1/*-01-hud-map.png` | 左侧 2D 像素头像 + 右侧金币/胶囊双行紧凑清晰，320px 竖屏与开发按钮、菜单按钮间留白充足 |
| 点击头像打开二次编辑（`02-reopen-edit`） | 通过 | `2026-12-25-manor-hud-v1/*-02-reopen-edit.png` | 标题栏右侧显示 `×` 关闭按钮，底部主按钮为「保存资料」，支持随时修改与取消 |
| 抽屉展开隐藏庄园信息块（`09-drawer-hud`） | 通过 | `2026-12-25-manor-profile-v4/*-09-drawer-hud.png` | 仓库抽屉展开时自动隐藏庄园信息块，顶部恢复现行金币／胶囊显示块 |

## 4. 未验证范围说明

- 无头浏览器截图不能证明真机触控手感、长会话内存驻留与实际帧率表现；
- 3D 积木风格人仔全量 54 项配件的逐一排列组合未逐个截图，抽查覆盖默认装扮及头饰/表情切换，其余模块均按统一防穿模规范与严格 ID 校验接入；
- 未运行单元测试套件（按项目验证授权规则，本次仅执行长期授权的 `render-ui.mjs` 界面审查与 PM 最终生产编译 `npm run build`）。
