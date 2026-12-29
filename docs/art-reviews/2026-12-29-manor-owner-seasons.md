# 庄园主四季主题 8 套配件（2D + 3D）验收记录

- 日期：2026-12-29
- 批次：春夏秋冬四季主题男女各 1 套，共 8 套 32 件配件（发型 8、头饰 8、服装 8、鞋子 8）
- 源素材目录（本地未入库）：`assets/source/ui-reviews/manor-owner-seasons/`
- 运行时目录：`src/content/manor-owner.json`（全量 474 个 WebP，缺失 0）
- 3D 积木人仔模块：`src/harbor/figures/manor-owner/{palette,hair,headwear,outfit,shoes}.ts`

## 1. 配件清单（32 件）

| 季节与风格 | 发型 | 头饰（闭顶） | 服装（双层拆分） | 鞋子（`overOutfit`） |
| --- | --- | --- | --- | --- |
| 春·女（嫩芽铃兰） | `hair_sn1_spring_braid` | `headwear_sn1_spring_clip`（否） | `outfit_sn1_spring_dress`（A/B 双层） | `shoes_sn1_spring_flats`（否） |
| 春·男（风筝嫩芽） | `hair_sn2_spring_crop` | `headwear_sn2_spring_cap`（是） | `outfit_sn2_spring_vest`（单层） | `shoes_sn2_spring_loafers`（否） |
| 夏·女（向日葵晴空） | `hair_sn3_summer_bob` | `headwear_sn3_summer_band`（否） | `outfit_sn3_summer_dress`（A/B 双层） | `shoes_sn3_summer_sandals`（否） |
| 夏·男（晴空祭典） | `hair_sn4_summer_short` | `headwear_sn4_summer_visor`（否） | `outfit_sn4_summer_shirt`（单层） | `shoes_sn4_summer_sandals`（否） |
| 秋·女（金杏红枫） | `hair_sn5_autumn_waves` | `headwear_sn5_autumn_beret`（是） | `outfit_sn5_autumn_dress`（A/B 双层） | `shoes_sn5_autumn_boots`（否） |
| 秋·男（枫叶学院） | `hair_sn6_autumn_layers` | `headwear_sn6_autumn_cap`（是） | `outfit_sn6_autumn_coat`（单层） | `shoes_sn6_autumn_boots`（否） |
| 冬·女（初雪绒球） | `hair_sn7_winter_bob` | `headwear_sn7_winter_beanie`（是） | `outfit_sn7_winter_coat`（A/B 双层） | `shoes_sn7_winter_boots`（否） |
| 冬·男（松林雪绒） | `hair_sn8_winter_crop` | `headwear_sn8_winter_ushanka`（是） | `outfit_sn8_winter_parka`（A/B 双层） | `shoes_sn8_winter_boots`（否） |

## 2. 检验结果

1. **原生透明 2D 审计**：全部 48 张源 PNG 为 `832×1248` 4 通道原生透明 RGBA（零抠图），经默认参数 `farm-pixelize` 像素化并导出 90 个新 WebP（58 图层 + 32 缩略图）。
2. **袖口／领口贴合检查（`check-outfit-fit.mjs`）**：
   - 源 PNG（`closeups-src/`）：**共 8 套，错误 0 处，提醒 0 处**，8 张 8× 特写全部逐张核查。
   - 运行时 WebP（`closeups-runtime/`）：**共 8 套，错误 0 处，提醒 0 处**，8 张 8× 特写全部逐张核查。
3. **独立 2D QA 复核**：
   - 首轮检出 3 项阻断（夏女／夏男露趾凉鞋在深肤色下鞋垫遮趾、冬男大衣近侧袖口内衬缺失与 Body B 左裤腰露底模）。
   - 修订重绘夏女／夏男为包头草编鞋＋短袜，并为 `outfit_sn8_winter_parka` 补齐 A/B `_back` 近侧暗色袖衬与 Body B 裤腰扩边。
   - 复审结论：**32 / 32 PASS，0 阻断缺陷**。
4. **3D 积木人仔与共面扫描（`check-figures-coplanar.mjs`）**：
   - 全量扫描结果：**`共面：0 处，0／4892 个组合`**。
   - 离屏四视角渲染（`0° / -40° / +40° / 155°`）核对 Body A、Body B 及无头饰态全部通过，2D／3D 造型与配色一一对应。
5. **存档兼容**：当前发布周期 `src/platform/world-save.ts` 已由同发布改动递增至 `saveBuild = 3`，遵循同一次发布只递增 1 次规则，未重复递增。

## 3. 未验证项

以下项目本次未执行（用户未在当前任务要求）：
- `npm run build` / `npm run build-dev` / TypeScript 编译
- `npm test`
- `npm run art:check`
- 游戏真实界面截图审查（`scripts/render-ui.mjs`）

## 4. 新增运行时 WebP 清单（共 90 个）

| 文件路径 | 字节数 | SHA-256 前 12 位 |
| --- | ---: | --- |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn1_spring_dress.webp` | 12532 | `3e5808a873a7` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn1_spring_dress_back.webp` | 18736 | `e7927563e4f9` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn3_summer_dress.webp` | 12446 | `fa1dec73d8c2` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn3_summer_dress_back.webp` | 20038 | `2bed0b8b4ca1` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn5_autumn_dress.webp` | 11920 | `aa2ab969db97` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn5_autumn_dress_back.webp` | 16398 | `35deb0772fdb` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn7_winter_coat.webp` | 14134 | `50f69c215f0e` |
| `public/manor-owner/body_a/outfit/feminine/outfit_sn7_winter_coat_back.webp` | 12942 | `3c1f628c98c1` |
| `public/manor-owner/body_a/outfit/masculine/outfit_sn2_spring_vest.webp` | 26378 | `7f733fa1776a` |
| `public/manor-owner/body_a/outfit/masculine/outfit_sn4_summer_shirt.webp` | 19250 | `42cd35fc36a7` |
| `public/manor-owner/body_a/outfit/masculine/outfit_sn6_autumn_coat.webp` | 26464 | `f75533999f41` |
| `public/manor-owner/body_a/outfit/masculine/outfit_sn8_winter_parka.webp` | 31732 | `e3b4bc3a6984` |
| `public/manor-owner/body_a/outfit/masculine/outfit_sn8_winter_parka_back.webp` | 1128 | `756aa92f9738` |
| `public/manor-owner/body_a/shoes/feminine/shoes_sn1_spring_flats.webp` | 8296 | `011f809b91a4` |
| `public/manor-owner/body_a/shoes/feminine/shoes_sn3_summer_sandals.webp` | 9850 | `107da3bc12fd` |
| `public/manor-owner/body_a/shoes/feminine/shoes_sn5_autumn_boots.webp` | 10558 | `06d87fe9e01e` |
| `public/manor-owner/body_a/shoes/feminine/shoes_sn7_winter_boots.webp` | 9026 | `2ed70cc6ac0e` |
| `public/manor-owner/body_a/shoes/masculine/shoes_sn2_spring_loafers.webp` | 8212 | `509039fd2136` |
| `public/manor-owner/body_a/shoes/masculine/shoes_sn4_summer_sandals.webp` | 8304 | `dcd8481c0e81` |
| `public/manor-owner/body_a/shoes/masculine/shoes_sn6_autumn_boots.webp` | 9120 | `563f6f6e203a` |
| `public/manor-owner/body_a/shoes/masculine/shoes_sn8_winter_boots.webp` | 8918 | `0b70473a9c4a` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn1_spring_dress.webp` | 11720 | `1eb9cb371909` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn1_spring_dress_back.webp` | 19542 | `53abbe2d189e` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn3_summer_dress.webp` | 12718 | `5eca2e56a35f` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn3_summer_dress_back.webp` | 19772 | `abc362ecbec4` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn5_autumn_dress.webp` | 11060 | `240ff2ab6561` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn5_autumn_dress_back.webp` | 16302 | `fb0328c5ba72` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn7_winter_coat.webp` | 14672 | `e59f6307f1db` |
| `public/manor-owner/body_b/outfit/feminine/outfit_sn7_winter_coat_back.webp` | 11808 | `6e5752fa2236` |
| `public/manor-owner/body_b/outfit/masculine/outfit_sn2_spring_vest.webp` | 23752 | `8039fb1ff426` |
| `public/manor-owner/body_b/outfit/masculine/outfit_sn4_summer_shirt.webp` | 17998 | `a472c06eeb2f` |
| `public/manor-owner/body_b/outfit/masculine/outfit_sn6_autumn_coat.webp` | 23094 | `d8b43c53201c` |
| `public/manor-owner/body_b/outfit/masculine/outfit_sn8_winter_parka.webp` | 26340 | `7ee83fac2dbe` |
| `public/manor-owner/body_b/outfit/masculine/outfit_sn8_winter_parka_back.webp` | 1130 | `3a31a672250f` |
| `public/manor-owner/body_b/shoes/feminine/shoes_sn1_spring_flats.webp` | 7400 | `5deafbf842d7` |
| `public/manor-owner/body_b/shoes/feminine/shoes_sn3_summer_sandals.webp` | 8864 | `145a656053f2` |
| `public/manor-owner/body_b/shoes/feminine/shoes_sn5_autumn_boots.webp` | 8422 | `7cdde854d9ba` |
| `public/manor-owner/body_b/shoes/feminine/shoes_sn7_winter_boots.webp` | 7508 | `aa6a1a754f17` |
| `public/manor-owner/body_b/shoes/masculine/shoes_sn2_spring_loafers.webp` | 8042 | `22dc9e55ced0` |
| `public/manor-owner/body_b/shoes/masculine/shoes_sn4_summer_sandals.webp` | 7504 | `7a537c598e36` |
| `public/manor-owner/body_b/shoes/masculine/shoes_sn6_autumn_boots.webp` | 7702 | `4092a2234ef1` |
| `public/manor-owner/body_b/shoes/masculine/shoes_sn8_winter_boots.webp` | 7510 | `b7e15820ac35` |
| `public/manor-owner/shared/hair/feminine/hair_sn1_spring_braid.webp` | 15914 | `87fca5b42cee` |
| `public/manor-owner/shared/hair/feminine/hair_sn3_summer_bob.webp` | 14436 | `56baf1f1d1b0` |
| `public/manor-owner/shared/hair/feminine/hair_sn5_autumn_waves.webp` | 14544 | `ceaac736e465` |
| `public/manor-owner/shared/hair/feminine/hair_sn7_winter_bob.webp` | 12238 | `287072297fa0` |
| `public/manor-owner/shared/hair/masculine/hair_sn2_spring_crop.webp` | 9810 | `224823a43b6b` |
| `public/manor-owner/shared/hair/masculine/hair_sn4_summer_short.webp` | 8698 | `67ae59db6b49` |
| `public/manor-owner/shared/hair/masculine/hair_sn6_autumn_layers.webp` | 7654 | `2604c8ab2eba` |
| `public/manor-owner/shared/hair/masculine/hair_sn8_winter_crop.webp` | 7662 | `6bf8f0cc327b` |
| `public/manor-owner/shared/headwear/feminine/headwear_sn1_spring_clip.webp` | 8186 | `afc73110fc8b` |
| `public/manor-owner/shared/headwear/feminine/headwear_sn3_summer_band.webp` | 5940 | `a46c3a04c64f` |
| `public/manor-owner/shared/headwear/feminine/headwear_sn5_autumn_beret.webp` | 6656 | `dd269f03e19e` |
| `public/manor-owner/shared/headwear/feminine/headwear_sn7_winter_beanie.webp` | 7750 | `57de50dcfa50` |
| `public/manor-owner/shared/headwear/masculine/headwear_sn2_spring_cap.webp` | 5554 | `95fb90db0221` |
| `public/manor-owner/shared/headwear/masculine/headwear_sn4_summer_visor.webp` | 5890 | `2bf714576adf` |
| `public/manor-owner/shared/headwear/masculine/headwear_sn6_autumn_cap.webp` | 6424 | `b05204fac85e` |
| `public/manor-owner/shared/headwear/masculine/headwear_sn8_winter_ushanka.webp` | 8396 | `29ff05c14b5d` |
| `public/manor-owner/thumbs/hair/hair_sn1_spring_braid.webp` | 6668 | `81ab1b6fe369` |
| `public/manor-owner/thumbs/hair/hair_sn2_spring_crop.webp` | 6108 | `54a09362bd8b` |
| `public/manor-owner/thumbs/hair/hair_sn3_summer_bob.webp` | 7646 | `2d97137317cf` |
| `public/manor-owner/thumbs/hair/hair_sn4_summer_short.webp` | 5316 | `c5bf4d219fa0` |
| `public/manor-owner/thumbs/hair/hair_sn5_autumn_waves.webp` | 6692 | `f68c39b87755` |
| `public/manor-owner/thumbs/hair/hair_sn6_autumn_layers.webp` | 5312 | `cc75c5a9a08f` |
| `public/manor-owner/thumbs/hair/hair_sn7_winter_bob.webp` | 7958 | `377c79190b16` |
| `public/manor-owner/thumbs/hair/hair_sn8_winter_crop.webp` | 5786 | `9fc861ff069e` |
| `public/manor-owner/thumbs/headwear/headwear_sn1_spring_clip.webp` | 7612 | `1c101080ec4d` |
| `public/manor-owner/thumbs/headwear/headwear_sn2_spring_cap.webp` | 3828 | `3aea5b6012c5` |
| `public/manor-owner/thumbs/headwear/headwear_sn3_summer_band.webp` | 4402 | `077683194975` |
| `public/manor-owner/thumbs/headwear/headwear_sn4_summer_visor.webp` | 3586 | `c261a3e1d1f8` |
| `public/manor-owner/thumbs/headwear/headwear_sn5_autumn_beret.webp` | 4014 | `618ec757167c` |
| `public/manor-owner/thumbs/headwear/headwear_sn6_autumn_cap.webp` | 3562 | `6c45b929ae8e` |
| `public/manor-owner/thumbs/headwear/headwear_sn7_winter_beanie.webp` | 5786 | `c026ef41d786` |
| `public/manor-owner/thumbs/headwear/headwear_sn8_winter_ushanka.webp` | 5392 | `a49202c350cc` |
| `public/manor-owner/thumbs/outfit/outfit_sn1_spring_dress.webp` | 5066 | `27456cb76cc9` |
| `public/manor-owner/thumbs/outfit/outfit_sn2_spring_vest.webp` | 3918 | `10266d84d06f` |
| `public/manor-owner/thumbs/outfit/outfit_sn3_summer_dress.webp` | 5416 | `f2a8df2f4a64` |
| `public/manor-owner/thumbs/outfit/outfit_sn4_summer_shirt.webp` | 4154 | `e944ae83e64b` |
| `public/manor-owner/thumbs/outfit/outfit_sn5_autumn_dress.webp` | 4470 | `621710788232` |
| `public/manor-owner/thumbs/outfit/outfit_sn6_autumn_coat.webp` | 3752 | `a8216880372c` |
| `public/manor-owner/thumbs/outfit/outfit_sn7_winter_coat.webp` | 4884 | `470fc13515d5` |
| `public/manor-owner/thumbs/outfit/outfit_sn8_winter_parka.webp` | 3504 | `de692ba68852` |
| `public/manor-owner/thumbs/shoes/shoes_sn1_spring_flats.webp` | 3958 | `a34722479257` |
| `public/manor-owner/thumbs/shoes/shoes_sn2_spring_loafers.webp` | 3728 | `3a61fc0b163c` |
| `public/manor-owner/thumbs/shoes/shoes_sn3_summer_sandals.webp` | 4514 | `86fc60067262` |
| `public/manor-owner/thumbs/shoes/shoes_sn4_summer_sandals.webp` | 3754 | `d50e02716160` |
| `public/manor-owner/thumbs/shoes/shoes_sn5_autumn_boots.webp` | 4614 | `621a7054e81b` |
| `public/manor-owner/thumbs/shoes/shoes_sn6_autumn_boots.webp` | 3504 | `d689b7726d63` |
| `public/manor-owner/thumbs/shoes/shoes_sn7_winter_boots.webp` | 4482 | `b38e890119be` |
| `public/manor-owner/thumbs/shoes/shoes_sn8_winter_boots.webp` | 3864 | `7061a5966ac0` |
