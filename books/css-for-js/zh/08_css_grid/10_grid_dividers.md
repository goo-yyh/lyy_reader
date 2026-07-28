# 网格分隔线

分隔线应该属于布局结构，而不是不可预测地重复加在每个子元素上。正确技术取决于线条是包围所有单元格、只出现在单元格之间，还是需要刻意留出内缩空间。

![A grid with borders around its cells](../../images/08_css_grid_10_01_the_same_layout_but_with_borders_around_each_grid_child.png)

## 连续的单像素线

把网格容器的背景作为线条颜色，再用一像素间距将它露出来：

```html
<section class="stats">
  <article><strong>24</strong><span>Open issues</span></article>
  <article><strong>8</strong><span>In review</span></article>
  <article><strong>19</strong><span>Completed</span></article>
</section>

<style>
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    padding: 1px;
    background: #9aa0a6;
  }

  .stats article {
    display: grid;
    gap: 0.25rem;
    min-width: 0;
    padding: 1rem;
    background: white;
  }
</style>
```

这样得到的是单倍宽度的线，不会出现相邻边框叠成双线的问题。`padding: 1px` 会在外缘露出同样颜色；如果只需要内部线条，可以移除它。

该技术要求每个网格单元拥有不透明背景。子元素透明时，分隔线颜色会透过整个单元格。

## 绑定到已知边界的分隔线

对于结构明确的编辑版面，可以让拥有边界的项目负责绘制边框：

```html
<main class="magazine">
  <article class="lead">Lead story</article>
  <article class="analysis">Analysis</article>
  <aside class="briefs">Briefs</aside>
</main>

<style>
  .magazine {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(12rem, 1fr);
    grid-template-areas:
      "lead briefs"
      "analysis briefs";
    gap: 1.5rem 2rem;
  }

  .lead {
    grid-area: lead;
    padding-block-end: 1.5rem;
    border-block-end: 1px solid #777;
  }

  .analysis {
    grid-area: analysis;
  }

  .briefs {
    grid-area: briefs;
    padding-inline-start: 2rem;
    border-inline-start: 1px solid #777;
  }

  @media (width < 44rem) {
    .magazine {
      grid-template-columns: 1fr;
      grid-template-areas:
        "lead"
        "analysis"
        "briefs";
    }

    .briefs {
      padding-block-start: 1.5rem;
      padding-inline-start: 0;
      border-block-start: 1px solid #777;
      border-inline-start: 0;
    }
  }
</style>
```

逻辑边框和内边距属性能明确表达方向，也更容易适应不同书写模式。当布局堆叠时，媒体查询会把分隔线从行内边界移到块边界。

## 内缩分隔线

有时线条不应该一直延伸到项目边缘：

![An editorial grid with inset dividers](../../images/08_css_grid_10_04_the_same_magazine_layout_but_with_gaps_between_the_inner_borders.png)

伪元素可以让分隔线独立于内容盒：

```css
.story {
  position: relative;
  padding-block-end: 2rem;
}

.story:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-inline: 1.25rem;
  inset-block-end: 0.75rem;
  block-size: 1px;
  background: #777;
}
```

伪元素只是装饰，不会影响轨道尺寸。项目需要用 `position: relative` 建立它的包含块。

对于竖向内缩分隔线，交换逻辑尺寸：

```css
.column:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-block: 1rem;
  inset-inline-end: -0.75rem;
  inline-size: 1px;
  background: #777;
}
```

## 动态集合

`:nth-child(3n)` 之类的选择器只适用于固定列数。当 auto-fit 网格改变轨道数量时，它们就会出错。对于真正动态的卡片网格，优先选择：

- 背景加间距技术，它会自动跟随生成的网格；
- 给每张卡片添加完整边框，前提是卡片边界正是想要的视觉语言；
- 如果只有特定行列边缘需要线条，由渲染层提供布局元数据。

CSS 目前无法仅根据 Grid 几何关系选择“生成网格中的最后一列项目”。

## 检查清单

选择分隔线方案之前，先回答：

1. 是否需要外框？
2. 线条应该跨越整条轨道，还是向内收缩？
3. 列数是否自动变化？
4. 透明子元素是否必须保持透明？
5. 布局堆叠后，分隔线应该如何变化？

把分隔线当成网格几何的一部分，才能让间距和响应式行为保持可预测。
