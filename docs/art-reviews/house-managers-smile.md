# 房屋管理员微笑全身原画

## 第二版 · 当前交付

仅使用任务女与经营男的原图分别引导 imagegen 从头绘制。[当前原图与提示词](house-managers-smile-v2.json)，两张均为 1024×1536 RGBA PNG。用户已确认微笑原图，游戏内未验证。

- 女款与任务女均为近侧肩在画面左侧，胸腹与面部略向右，目光向玩家。双脚靠近落地，手提小钥匙，露虎牙微笑。
- 男款与经营男均为肩线、腰胯和脸朝画面右侧，双脚分开站立。男款手整领带，另一手插袋，腰挂钥匙，取消抱房模型。

## 六张表情差分

首批差分出现背景填色，第二批表情夸张，均退回。最终采用[面部原画与提示词](../../assets/source/art/managers/house/expressions/sources.json)，按不高兴、高兴、生气三行[合成](../../assets/source/art/managers/house/expressions/compose.mjs)。六张 PNG 的 Alpha 通道与各自微笑底图一致，脸外保留原图。

女款依次为侧眼轻撇嘴、眯眼露虎牙、蹙眉抿嘴，男款为挑眉冷眼、歪嘴浅笑、压眉开口。已对照成品面部，待用户确认。未接入游戏，游戏内未验证。

证据图仅本地保存于 `assets/source/art/managers/house/reviews/faces.png`，SHA256 `BD41C8AC5DCCB61166BBC3FE9069A4FA632B2C1E6776DDB465EE7C47FB4A24D5`。每格 320×300，女、男分别自 (340,40)、(340,0) 裁切，微笑在首列。
