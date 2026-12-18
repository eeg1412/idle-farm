# 田园装饰昼夜与动物位置审阅

2026-12-18。用户反馈牧场动物偏向左下、三种建筑缺少灯和光源，并询问鱼塘游线。以[上轮流程截图](2026-12-18-farm-flow.md)定位原问题，以[田园装饰规格](../ui/pages/estate.md)和本轮要求为准。重点观察居中程度、成体数量、灯具、局部照明与遮挡。用户对修订版的认可待确认。

## 退回单 FARM-LIGHT-01

- 初版鱼塘 F02 局部灯光和近景构图不合格，证据见 `assets/plot/reviews/farm-light/v1/pond.png` 及下表散列。两格左侧均可见灯柱叠在玻璃前面，右格夜间亮区主要在左岸。牧场花架遮住池前部分石岸。
- scene 仅将鱼塘灯臂从岸边斜挑到水面上方。灯柱保留原位，玻璃中心由 (−3, 2.51, 0) 移到 (−1.75, 2.51, 0.5)。保留原鱼、游线、石岸、水草与生产设施。render 保留相邻摆放的同框图，近景独立摆放，重新截取两类动物与三座装饰的日夜画面。

## 修订版取景

使用 `node scripts/capture-farm-decor.mjs --lighting` 从本机 Vite 提供的游戏画布出图。Chrome 独立示例庄园，简中竖屏 420×720，设备倍率 2，高画质省电模式。每组左侧为本地中午 12 时，右侧为晚上 21 时，按上海时区运行。以默认地图方位角 0.165 弧度、仰角 0.747 弧度取景。浏览器时钟定格真实动作，sharp 原像素横拼。装饰无生产批次和产量。初版 `v1/` 记录改灯前的模型和相邻布局，现行命令重拍修订版。

同框中 C01 成熟小麦、F02 鲤鱼、L07 肉兔从后至前依次相邻摆放，镜头缩放 3.8。两张近景分别在独立地块展示相同品种，镜头缩放 5.5，仅截取建筑所在区域。

## 复查结论

- `wide.png` 通过本次同框静帧审阅。1680×1440。可见小径、左岸和花架三盏灯，日间有实体灯具，夜间均有局部暖光。三行小麦各五株，风车和前排可见。相邻摆放时花架仍在镜头中遮挡鱼塘前沿一部分，近景另拍。
- `ranch.png` 通过本次牧场静帧审阅。1680×812。三只肉兔在花架前一后两前，耳、脸及四周草地可辨。光落在横栏与后排草地，前排两只处于较暗区域。
- `pond.png` 通过本次鱼塘静帧审阅，FARM-LIGHT-01 关闭。1680×812。鲤鱼一条，左右两侧均见水面，四边石岸入镜。灯柱与灯泡错开，夜间左侧水面、鱼尾和部分鱼身受光。
- 以上同时查看六张日夜单帧。仅核对所示三种品种和视角，未拍摄抽屉、旋转、空景及其他品种。单帧不证明完整游动轨迹或连续昼夜过渡。未运行测试、类型检查或实体手机验证。

证据图仅本地保存。见[本地路径与 SHA-256 清单](2026-12-18-farm-light.json)。重新出图时镜头过渡、地图动作和浏览器渲染环境可能造成散列变化，按新版本审阅。

| 本地路径 | SHA-256 |
| --- | --- |
| `assets/plot/reviews/farm-light/pond.png` | `c7240d27f9036b05a8ee64c922bc2a5c378134c4d041df8c4fe5955fbacc1295` |
| `assets/plot/reviews/farm-light/pond-day.png` | `32034bac9ca093e157abc7223f10203c86935f4407eaa3452df22cf738674a9d` |
| `assets/plot/reviews/farm-light/pond-night.png` | `5df1efca90650c7149ce963e11b0ef6f33f6841b03abe87551581d07db922208` |
| `assets/plot/reviews/farm-light/ranch.png` | `07031d97761756c487b393d3634d06b083cf4bd5573878908f72d90c1818d881` |
| `assets/plot/reviews/farm-light/ranch-day.png` | `75fbc382301b6d322e1c17c62c9a8f22d1d7422069baf87acbdd227f851a2bac` |
| `assets/plot/reviews/farm-light/ranch-night.png` | `339fa3a279e0b3a412af3a2bbaf3491c7e9b60ee94f2df84781d59e3e142ca6c` |
| `assets/plot/reviews/farm-light/v1/pond.png` | `4a0c52af0a4806f5f0d826af13b86fd97eef5df8f5a4bd777e14372f995c2a58` |
| `assets/plot/reviews/farm-light/v1/ranch.png` | `aad91dd6308a633623de4a4f990989b32c8c9c1f26499253f07a83662e9123da` |
| `assets/plot/reviews/farm-light/v1/wide.png` | `014c9c17011312fd9f98cc8dab1df7501809fa26ddd36e1d66dacb1408ccd0e7` |
| `assets/plot/reviews/farm-light/wide.png` | `51d440295da4708dd19bea43d6d444ce188379fa2438fd5f4b313ddc4af706c3` |
| `assets/plot/reviews/farm-light/wide-day.png` | `8cda27f9ab874631c86a5c9ab891cb49bba22e4e6994b32bc21fc28ddee4da2c` |
| `assets/plot/reviews/farm-light/wide-night.png` | `cd7c92859af150280e28b102205593580adf32330d8f9d5af50cf54f52373bfc` |
