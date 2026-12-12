# 马鹿与乌头驴绘图来源

进食与选择图分别调用内置 `image_gen`。进食图使用 `assets/livestock/animals/L19/adult-0.png` 作为像素组织与朝向参考。选择图各自由本 ID 成年／成熟进食成品的第 0、3 帧提供身份和像素组织参考，路径、原画尺寸和哈希见 `choice-registration-v7.json`。

## 进食原画

`raw/l31-kampo-feeding-v1.png` 第一行依次为成年四帧。`raw/l32-kampo-feeding-v1.png` 前三行依次为幼年、成长、成熟四帧。两张原稿均为 1254 × 1254 PNG，保留实际输出的透明通道。裁切取登记的同阶段共享相对窗口和蹄底档点，乌头驴另用逐格边界排除原画格间的独立点状标记。`feeding-registration-v5.json` 保存真实源坐标，`layout.json` 保存阶段与场景规格。

共享提示词

> Use case: stylized-concept. Draw ORIGINAL production 16-bit pixel game animal animation art on genuine transparent RGBA. Image 1 is ONLY style reference and direction reference. Organize on an exactly square 5 by 5 transparent equally spaced grid, align centers to columns and rows at 10%, 30%, 50%, 70%, 90% of the canvas. Fill the first four columns of the specified rows ONLY. Leave all remaining cells clear. No grid lines, no annotations, no floor, shadows, trough, vegetation, feed or effects. No logos. Each occupied cell has one complete compact sprite, margin >12% all around, with all four hooves and ears / tails / antlers intact and no crossings. Body faces screen right in 3/4 view and muzzle lowered to eat. Reference keeps detail with chunky clusters and clear dark outer contour, show deliberate pixels and limited grouped colors, and maintain coherent anatomy. In each row the torso, extremities and all four hooves have pixel-identical poses and registration across four cells; ONLY animate lower head, jaw and muzzle subtly and distinctly: bite down, small down tug, chew low, then slight return while still low. Same stool-free body, camera and scale across an entire row. Keep 75% of cell width for complete animal.

L31 附加提示词

> First row only: an adult male red deer (Cervus elaphus), rich russet brown with lean humps and cream tan rump, slender black hooves, large branched fuzzy velvet antlers, warm brown ears, small tail. Four independently drawn sequential real idle drawings with a fine chewing lower jaw movement. The antlers should project forward with lowered head and remain fully inside each cell.

L32 附加提示词

> Three rows: first an immature ink-black Wutou donkey foal with long ears and fuzzy dark grey coat, second growing black Wutou donkey adolescent with matte charcoal coat and black upright mane, third adult black Wutou donkey with long pricked ears, charcoal-black coat, short stand-up mane, grey-black muzzle and sparse black tail tuft, sturdier folded body. Strong readable silhouette even with black coat. The foal has clear youthful big head and proportionately thin legs, long ears, small body. Within each of those three rows, four independent equally spaced drawings with low chewing jaw; legs remain in exactly the same pose. Keep row 4 and row 5 clear. Groomed domestic donkey, no harness.

## 独立抬头选择图

L31 `raw/l31-kampo-choice-v1.png`

> Use case: precise-object-edit. Generate a NEW independent character portrait sprite for a 96px livestock chooser. Input 1 and Input 2 are the current same approved-identity red deer feeding sprite frames 0 and 3, both are identity + style reference, not a background or composition. Paint that exact adult red deer with the same compact anatomy, four legs, same russet coat, light cream rump stripe, black toes, long brown ears, broad warm brown branched fuzzy velvet antlers and expressive eyes. Single full-body animal, with complete antlers tips and legs, neutral casually HEAD-UP ordinary standing, facing toward the right in a three-quarter side view. Slightly lifted alert nose, no eating, no exaggerated smile. Rebalance neck and upright antlers anatomically, retain the inherent color, stance and pixel clusters from references. Sharp readable native pixel-art sprite, deliberate clusters and discrete shading. Fill most of square canvas with clear transparent 10% padding all around. Genuine RGBA transparent background. No ground, habitat, text, shadow, name, frame, tray or feed.

L32 `raw/l32-kampo-choice-v1.png`

> Use case: precise-object-edit. Generate a NEW independent character portrait sprite for a 96px livestock chooser. Input 1 and Input 2 are the current same adult Wutou black donkey feeding sprite frames 0 and 3, both are identity + style references. Paint that exact mature donkey with the same compact anatomy, quadruped legs, deep charcoal-black coat with discrete grouped highlights, grey-black muzzle, four intact stumpy soot-colored hooves, long ears with warm greige interior, black upright short mane, and black tail tuft. Single full-body animal, with complete ears and hooves, neutral casually HEAD-UP ordinary standing, facing toward the right in a three-quarter side view. Slightly lifted neutral nose and alert ears, relaxed mouth, no eating. Rebalance neck and upright ears anatomically, retain the recognizable color, stance and native pixel clusters from references. Sharp readable pixel-art sprite, deliberate clusters and discrete shading. Fill most of square canvas with clear transparent 10% padding all around. Genuine RGBA transparent background. No ground, habitat, text, shadow, name, frame, tray or feed.
