# 庄园主旧服装袖口对齐修补审图报告（2026-12-29）

## 范围与结论

| 服装 | 体型 | 修补内容 | 结论 |
| --- | --- | --- | --- |
| `outfit_f1_olive_apron`、`outfit_f2_harbor_sailor`、`outfit_f6_strawberry_sweet`、`outfit_f8_rose_classic`、`outfit_f10_matcha_tea` | B | 近侧袖口内衬补齐并移至 `_back`；清除压在手臂内缘的内衬小块 | 通过 |
| `outfit_f4_apricot_tea` | B | 同上；远侧袖口内衬在前层按手臂外缘补齐 | 通过 |
| `outfit_f9_sky_alice` | A、B | 清除拆层时留在前层、压住手臂的后腰蝴蝶结一角；体型 B 另清除手臂内缘的内衬小块 | 通过 |
| `outfit_m2_corduroy_jacket` | B | 补齐远侧袖角与手腕之间的空隙 | 通过 |

## 处理方式

- 直接修补 `public/manor-owner/` 运行期图层。`f1`、`f2`、`f4`、`m2` 的 `832×1248` 原图不在本地；`f6`、`f8`、`f9`、`f10` 本地只有未拆层原图。从旧原图重新导出会覆盖本次修补，重新导出后必须再次运行袖口检查。
- 除 `m2` 外均为无损 WebP，修补区以外像素不变。`m2` 原为有损 WebP，以质量 95 重新编码，与编码前的均方根误差为 1.40（0–255）。
- 缩略图未更新。

## 检查

- `check-outfit-fit.mjs` 检查全部 20 套运行期服装：错误 0 处，提醒 11 处（体型 B 近侧袖子未随手臂移动）。
- 上表修补部位已在 `porcelain` 与 `cocoa` 肤色下查看特写。
- 游戏内显示、编译与测试：未验证。

## 证据图（仅本地保存）

由 `node .agents/skills/idle-farm-manor-owner-parts/scripts/check-outfit-fit.mjs --only <服装 ID> --closeups <目录>` 重新生成。

| 路径 | SHA-256 |
| --- | --- |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f10_matcha_tea.png` | `afdade19538756b59cdf0f4a55e7e7acd76f304823ab79bec3f54adfb6f5f260` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f1_olive_apron.png` | `e688b9390ae180ea0970db0a87c04c70e6736e606706c0c2cd89d63230892456` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f2_harbor_sailor.png` | `217eb5d2f12e035d6ea6e4e53828b13337d8d103d81824495cc8a03aac70236f` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f4_apricot_tea.png` | `be145ac827238b6426150f2b76b7982f0bbeb360309994a1a08bb9be1b7c40dc` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f6_strawberry_sweet.png` | `64f7cc4150a38ccd26f2160720da8c66693c24d813dad887da63d4da4549c465` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f8_rose_classic.png` | `c2d234f1c11aeb0f91e229cde3acf7f867194c632971306e462d918a5ed9eb38` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_f9_sky_alice.png` | `3b0b92e461536519ae20b47888bf6a82f25b9f1546689eec5b6075b0eb55e76b` |
| `assets/source/ui-reviews/manor-owner-cuff-fix/outfit_m2_corduroy_jacket.png` | `5842b29e81bdf2a4e6b4448205cc668e3b84bc1b4510fb519da86a281df8f45a` |
