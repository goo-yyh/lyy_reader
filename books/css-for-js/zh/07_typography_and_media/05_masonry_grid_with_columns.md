# 使用多栏实现类瀑布流布局

瀑布流布局会把高度不等的卡片紧密装入多条垂直轨道：

![高度不等的卡片紧密排列在多条轨道中](../../images/07_typography_and_media_05_01_a_grid_of_photos_neatly_interlaced.png)

普通 Grid 会让项目共享行，因此高卡片可能在较矮的相邻项目下面留下空白：

![按行对齐的卡片留下大片空隙](../../images/07_typography_and_media_05_02_a_grid_of_photos_with_huge_gaps_between_each_row.png)

多栏布局无需测量项目高度，就能消除这些视觉空隙。

## 一份完整的多栏方案

```html
<ul class="gallery" aria-label="Color studies">
  <li class="card card--tall"><span>One</span></li>
  <li class="card"><span>Two</span></li>
  <li class="card card--short"><span>Three</span></li>
  <li class="card card--tall"><span>Four</span></li>
  <li class="card"><span>Five</span></li>
  <li class="card card--short"><span>Six</span></li>
</ul>
```

```css
.gallery {
  columns: 4 12rem;
  column-gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  display: grid;
  min-block-size: 12rem;
  margin-block-end: 1rem;
  break-inside: avoid;
  place-items: center;
  border-radius: 0.75rem;
  color: white;
  background: linear-gradient(135deg, hsl(260deg 70% 50%), hsl(320deg 80% 55%));
}

.card--short {
  min-block-size: 8rem;
}

.card--tall {
  min-block-size: 18rem;
}
```

`columns: 4 12rem` 设置最多四栏，并把 `12rem` 作为目标栏宽。`column-gap` 产生水平间隙，卡片的块末端外边距产生垂直间隙。`break-inside: avoid` 请求浏览器不要把卡片拆到两栏。

## 决定性限制：顺序

多栏内容会**先向下填满一栏，再横向移动**：

![按栏优先的内容顺序](../../images/07_typography_and_media_05_03_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

而人们通常会**逐行横向**理解画廊：

![按行优先的视觉理解](../../images/07_typography_and_media_05_04_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

DOM、屏幕阅读器和键盘焦点顺序仍然是按栏优先。如果卡片是链接或带排名的结果，焦点在视觉上会纵向跳动，与阅读路径冲突。不要仅为了模仿横向行而重排 DOM；那只会用另一个阅读顺序问题取代当前问题，也会破坏单栏布局。

追加新项目时，多栏平衡还会重新分配已有卡片：

| 预期的追加方式 | 多栏的实际结果 |
| --- | --- |
| ![新卡片接在已有布局之后](../../images/07_typography_and_media_05_05_demonstration_of_new_items_added_to_the_bottom_in_a_3_column_layout.png) | ![卡片在各栏之间重新分配](../../images/07_typography_and_media_05_06_demonstration_of_new_items_added_to_the_right_column_in_a_3_column_layout.png) |

只有满足以下条件时，才适合采用多栏方案：

- 项目不可交互，或它们的先后顺序没有含义；
- 插入项目后重新平衡可以接受；
- 没有项目需要跨越多条轨道；
- 单栏时的 DOM 顺序本身就是正确的。

搜索结果、信息流、仪表盘和大量键盘操作的界面应保持按行优先顺序。经过测量的 JavaScript 布局或成熟框架组件可以在不改变 DOM 顺序的情况下放置项目，但图像、字体或容器尺寸变化后都必须重新计算。

## 原生 CSS 瀑布流仍在演进

CSS 工作组正在设计一种一维 Grid 变体，当前草案中称为 **grid lanes**：

```css
@supports (display: grid-lanes) {
  .gallery {
    display: grid-lanes;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 1rem;
  }
}
```

它的语法和行为仍属于工作草案，未来可能继续变化。应把它当作渐进实验，而不是生产基线，并针对项目的浏览器支持策略逐一验证。当前设计及其阅读顺序问题记录在 [CSS Grid Layout Level 3](https://www.w3.org/TR/css-grid-3/) 中。

## 选择实现方式

| 需求 | 合适的起点 |
| --- | --- |
| 装饰性、无顺序画廊 | 多栏布局 |
| 等高卡片或严格对齐的行 | CSS Grid |
| 有顺序、可交互的瀑布流 | 测量式定位或成熟瀑布流组件 |
| 实验环境 | 在 `@supports` 后使用 Grid lanes |

不能只根据视觉形状选择布局算法。应先确定内容顺序和交互方式，再选择能保住这两点的最简单实现。
