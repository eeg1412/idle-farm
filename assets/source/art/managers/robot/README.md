# 夜班代工机器人立绘

男女分别以用户提供的设计图、原游戏动作和对应人类管理员的现有立绘为参考，绘制独立透明原画。女版保留银色发辫、黄铜关节和招手动作，男版保留短银发、背带与诊断板。各从同一张原画独立重绘高兴、失落、生气表情。

`python3 scripts/export-robot-portraits.py` 保持同一性别的服装、机械部件、头发、剪影和视线位置，以重绘稿的脸部替换对应区域。原画裁切后向下采样，输出 920×578 的无损 WebP。运行时保留 460×289 逻辑画框。脸位登记见 `anchors.json`。源图、绘图提示和运行文件哈希见 `source-manifest.json`；原版双人原稿 [robot-night-shift.png](../../../../../docs/Pixel-Characters-Complete-Pack/立绘/15_夜班代工机器人/robot-night-shift.png) 保留为历史对照。
