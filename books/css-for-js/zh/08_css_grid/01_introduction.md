# 简介

![CSS Grid cover](../../images/08_css_grid_01_cover.png)

CSS Grid 是一种二维布局系统。我们可以在容器上定义行和列，再把它的子元素放进这套共享的坐标系。

当两个轴上的关系都很重要时，Grid 尤其合适：

- 包含页头、侧栏、正文和页脚的页面骨架；
- 各列需要彼此对齐的卡片集合；
- 图片偶尔需要突破正文宽度的文章；
- 日历、仪表盘或报纸版面。

![A three-column newspaper layout](../../images/08_css_grid_01_01_a_screenshot_of_a_3_column_newspaper_website.png)

## Grid 与 Flexbox 解决不同形状的问题

Flexbox 沿一个主轴分配元素，通常很适合导航栏、按钮组或纵向控件栈。

Grid 同时控制行和列。元素可以跨越多条轨道、与另一个元素重叠，也能和相隔多个兄弟节点的内容对齐。

二者并非竞争关系。常见页面会用 Grid 搭建大结构，再在各个组件内部使用 Flexbox。

## 核心工作流程

一套实用的 Grid 工作流程包含四步：

1. 把容器变成网格格式化上下文。
2. 描述显式轨道、区域，或同时描述两者。
3. 让自动放置处理普通元素。
4. 只有在设计确实需要时才添加显式定位。

```html
<main class="page">
  <nav>Navigation</nav>
  <article>Main story</article>
  <aside>Related stories</aside>
</main>

<style>
  .page {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) 16rem;
    gap: 1.5rem;
  }

  @media (width < 48rem) {
    .page {
      grid-template-columns: 1fr;
    }
  }
</style>
```

中间的 `minmax(0, 1fr)` 轨道被刻意允许缩小到内容的内在最小尺寸以下。后续会解释它为何能避免常见的溢出问题。

## 本模块要建立的能力

我们会从心智模型逐步走向实际构建：

- 轨道、网格线、单元格、区域，以及显式/隐式网格；
- 自动放置、对齐、内在尺寸和流式重复；
- 分隔线、居中页头、粘性侧栏和全出血内容；
- 溢出诊断与可靠修复；
- `subgrid`，包括动态卡片布局及其重要限制；
- 一份完整的响应式报纸布局练习。

目标不是背诵代码片段，而是理解 Grid 算法中哪一部分决定了哪一种结果。这样遇到陌生布局时，我们也能准确推理。
