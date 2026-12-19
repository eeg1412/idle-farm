# 产线页签、大地图「产线」按钮与料坊／工房来源筛选位置

## 用户原话

1. 「给所有产线类管理建筑增加新的tab，方便用户自由切换别的产线。」
2. 「在大地图建造按钮上面 增加产线按钮，这个按钮你先不做图标，留个位置。我后面会用绘图AI做图标上去，打开后就是产线管理界面，也就是1的其中一个界面的第一排序，说起排序我准备这么排 ，农业 畜牧 水产 矿业 料坊 工房。」
3. 「原本料坊和工房有类似的筛选，和tab名字类似会招来玩家误会，统一挪到 批量管理那一栏的下面一行，然后标注 筛选：select 的形式。」
4. 追加：「料坊工坊的筛选右对齐，select 紧凑一些 节约空间」
5. 最终：「算了 筛选还是改回按钮组吧，不要筛选2个字，位置仍然是批量管理下面的一行」
6. 图标追加：「给大地图 产线按钮绘制图标 风格和 建造按钮一致！」
7. 图标重画：「产线图标没有突出产线的感觉！重画！我只是说风格一致 没说元素一致！」
8. 题材修正：「你搞清楚这个游戏的产线是什么意思再绘制！！！！」
9. 简化图案：「太丑太复杂了，重画 你没必要什么元素都要」

同批的智能排产见 [智能排产式样](2026-12-19-smart-production-plan.md)，不在本任务范围内。

## 规则

- 产线页签：六个产线管理页在管理员横幅之后、页面内容最前显示一行页签「农业｜畜牧｜水产｜矿业｜料坊｜工房」，分别对应田地、畜牧、鱼塘、矿洞、料坊、工房页，样式同行脚商页签（`framed`、`sticky`），另用 `compact` 使六项排在同一行。六项始终显示。详细行为见 [产线页签](../ui/pages/fields.md#产线页签)。
- 大地图「产线」按钮：位于「建造」按钮正上方，同宽（`min(132, 可用宽)`）、同高 48、同为金色、右对齐，纵向位置 `bottom − 110`（建造为 `bottom − 55`，两按钮间距 7，与建造按钮到底边的间距一致）。左侧显示 34 逻辑像素的[产线图标](../art-reviews/2026-12-19-harbor-lines.md)，图标键 `harbor-lines`。显示条件与「建造」相同。点击调用 `openEstateSite('field')`，等同点击地图田地建筑。见 [大地图](../ui/pages/estate.md#生产区与建造)。
- 料坊／工房来源筛选：「全部｜农业｜畜牧｜水产｜矿业」按钮组（`sourceTabs`，`{ style: 'filter', compact: true }`）从页面顶部移到「批量管理｜缩小｜放大」按钮行正下方的单独一行，顶部只留产线页签；不加「筛选」文字。选中后的效果不变（写入 `workshopSource<I|P>`、清除 `id` 与 `positionedSourceId`、滚动归零、刷新）。见 [料坊与工房](../ui/pages/workshop.md)。配方选择弹窗内的来源按钮组不变。
- 演变：按原话 3 先改为「筛选：」下拉框，按原话 4 改为右对齐紧凑下拉，按原话 5 改回按钮组。下拉控件 `layoutUI.select` 及其弹出层代码保留，当前无调用方；词条 `production.page.filterLabel` 已从 12 种语言删除。

## 实现位置

- `src/view/canvas-ui.ts`
  - `switchProductionPage(page)`：产线页之间原位换页，沿用 `go()` 的换页步骤（`rememberContext`、`resetManagerSpeech`、清除目标页对白键、`onNavigate`、焦点归位），不改 `pageParent`／`linkedEntryParent`，以 `recordRoute(true)` 替换浏览器记录；当前页、非产线页、有弹窗、等待中或浏览器返回进行中时不动作。经 `ui.switchProductionPage` 提供给页面。
  - `uiIconKeys` 登记 `harbor-lines`，与 `harbor-build` 共用 `buttonAt` 的前置图标排版和按需加载流程。图标载入前后文字位置不变，移除临时占位选项 `reserveIcon`。
  - 大地图「产线」按钮绘制于「建造」按钮之前（键盘焦点先到「产线」）。
  - 保留未使用的 `layoutUI.select(id, label, options, selected, onSelect)`：用现有 gl-ui 原语组合的下拉控件（「筛选」类标签与下拉框作为一组右对齐，框宽按最长选项收紧、上限内容宽 60%，高度同紧凑筛选按钮，展开列表与框同宽）。展开状态存于 `selectPopup`，列表由所在 `scrollArea` 经 `scrollOverlays` 挂载在内容、吸附行与固定底栏之上；收起时机为选择选项、点列表外、Escape、滚动、弹窗／菜单／角色讲解／开场介绍或换页。
- `src/view/production-pages.ts`：`productionLineTabs(ui, kind)`；`renderProduction`、`renderWorkshop` 在页首调用；`renderWorkshop` 的 `sourceTabs` 调用移到 `productionLayout` 之后，回调不变。
- 词条：`nav.lineTabs.{C,L,F,M,I,P}`、`harbor.linesEntry`，12 种语言均已写入。来源按钮文字沿用 `sourceLabel`（`game.source.*`）。

## 补齐的环节

1. 页签换页保持原来源（返回按钮语义），浏览器记录替换当前条目，后退不在页签间来回。
2. 页签换页按换页处理管理员横幅与对白（`resetManagerSpeech`、清除目标页对白键），不额外触发其他台词；课程访问随 `current` 变化按新页面计。
3. 页签使用 `keepScroll`，换页不把离开页的滚动清零。
4. 「产线」按钮与「建造」按钮同显同隐，摆放模式、引导、角色对话、弹窗与菜单期间都不显示。
5. 引导标记：来源按钮组不带引导标记（`guides` 未传）；任务引导的来源定向经 `focusSource` 写入页面状态，课程 `showAllLessonSources` 直接写 `workshopSource<I|P>`，两者都不指向按钮控件，移位后仍有效。

## 待确认

页签标签在非中文语言中较长（如 `de-DE` 的 Verarbeitung、`pt-BR` 的 Processamento），按排版规则缩字号显示；是否需要更短的译名待确认。

## 未验证

全部行为均未验证：未运行编译、测试、预览或画面检查。包括页签单行排布与缩字效果、来源按钮组在新位置的排布、键盘焦点顺序、「产线」按钮与地图其他元素是否重叠（读码判断右下无其他界面控件）、浏览器记录替换后的后退路径。保留的下拉控件当前无调用方，未经运行。
