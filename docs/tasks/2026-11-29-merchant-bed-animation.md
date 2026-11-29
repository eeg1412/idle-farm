# 行脚商睡袋出入动画

庄园大地图按原昼夜时钟安排行脚商回营和起床。开摊、闭摊及两个外观均使用同一动作顺序。入睡和起床分别播放独立编排的三维姿势，夜里保持原来的休息姿势，早上站稳后再走路。白天收起的睡袋留在原营地；动作期间由对应姿势内的床铺接管。姿势、睡袋和人物使用原场景的日照与摊车灯光。

| 所有者 | 成果 |
| --- | --- |
| merchant_bed_animation_art | 两段三维姿势、角色分部绘制及 GLB 导出 |
| merchant_bed_animation_runtime | 地图作息、帧播放、营地位置及生命周期 |
| 主代理 | 导出成品、完整时序检查、浏览器画面和 Sites 发布 |

从仓库根目录重新生成两个行脚商模型：

```sh
node scripts/export-estate-live-managers.mjs ../ink-upstream merchant-female merchant-male
```
