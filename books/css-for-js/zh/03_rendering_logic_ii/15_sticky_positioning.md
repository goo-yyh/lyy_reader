# 粘性定位

`position: sticky` 会让盒子保留在常规流中，然后调整它的视觉偏移，使它尽量停留在由**最近滚动口**与自身**包含块**共同确定的矩形内。

它并不是从 `relative` 切换到 `fixed`。粘性定位有自己独立的算法：

- 盒子的原始空间会继续保留；
- 一条轴上至少一个非 `auto` 的 inset 定义粘性约束；
- 最近祖先滚动容器提供滚动口；
- 包含块阻止粘性盒子离开自己的布局区段；
- 粘性盒子始终建立层叠上下文。

## 粘性章节标题

```html
<style>
  .document-section {
    min-height: 60vh;
    border-block-start: 1px solid silver;
  }

  .document-section h2 {
    position: sticky;
    top: 0;
    z-index: 1;
    margin: 0;
    padding: 8px 16px;
    background: white;
  }
</style>

<section class="document-section">
  <h2>Introduction</h2>
  <p>Long section content…</p>
</section>

<section class="document-section">
  <h2>Implementation</h2>
  <p>More long section content…</p>
</section>
```

当各自 section 穿过滚动口时，标题会粘在顶部。section 的块结束边到来后，标题会跟着离开。这是包含块约束的结果，并不是标题“知道”下一个标题在哪里。

## inset 定义粘性视图矩形

目标轴上至少有一个 inset 必须不是 `auto`：

```css
.toolbar {
  position: sticky;
  top: 12px;
}
```

`top: 12px` 表示：在粘性约束生效时，工具栏的 margin box 不应靠近滚动口顶边到小于 12px。它不是永久向下平移 12px。

如果某条轴两端的 inset 都是 `auto`，盒子在该轴上的行为与相对定位相同。逻辑属性可以跨书写模式表达相同意图：

```css
.toolbar {
  position: sticky;
  inset-block-start: 12px;
}
```

负 inset 是有效值，可以延迟粘附或只显示粘性盒子的一部分，但必须保证重要内容和焦点指示器仍然可见。

## 最近滚动容器优先

```html
<style>
  .panel {
    max-height: 240px;
    overflow: auto;
    border: 2px solid;
  }

  .panel-header {
    position: sticky;
    top: 0;
    background: white;
  }
</style>

<section class="panel">
  <h2 class="panel-header">Activity</h2>
  <p>Scrollable panel content…</p>
  <p>More panel content…</p>
</section>
```

标题会粘在 `.panel` 的滚动口上，而不是文档 viewport 上。

使用 `overflow: hidden` 的祖先也会创建滚动容器，即使用户通常无法滚动它，它仍可能成为 sticky 参照。`overflow: clip` 不会创建滚动容器。

## sticky 仍在常规流中

对比 sticky 与 fixed：

```html
<style>
  .stack {
    border: 2px solid;
  }

  .item {
    min-height: 80px;
  }

  .item:first-child {
    position: sticky;
    top: 0;
    background: mistyrose;
  }
</style>

<div class="stack">
  <div class="item">Sticky and still reserving space</div>
  <div class="item">Second item</div>
  <div class="item">Third item</div>
</div>
```

第一个项目会参与 `.stack` 的高度计算，后续项目也从它的原始位置之后开始。fixed 或 absolute 项目会脱离常规流，不预留空间。

## 横向粘性定位

粘性约束也适用于行内轴。表格的第一列可以在包装器横向滚动时保持可见：

```css
.table-scroller {
  overflow: auto;
}

th:first-child,
td:first-child {
  position: sticky;
  left: 0;
  background: white;
}

thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: white;
}

thead th:first-child {
  z-index: 3;
}
```

左上角表头会同时覆盖粘性行和粘性列，因此需要最高的局部层级。应保留 table 语义，并验证键盘焦点与缩放行为。

## 防止粘性 header 遮住目标

粘性应用 header 可能遮挡片段导航或聚焦目标。可以预留滚动空间：

```css
html {
  scroll-padding-top: var(--header-height);
}

[id] {
  scroll-margin-top: var(--header-height);
}
```

如果 header 高度会随换行或缩放变化，不要依赖过期的硬编码值。应优先采用稳定布局、响应式自定义属性，或在确有需要时测量。

## 产生可见移动所需的条件

一条有效的 sticky 声明可能看起来没有移动，常见原因包括：

- 目标轴两端 inset 都未设置；
- 最近滚动容器根本没有滚动；
- 包含块太短，没有移动距离；
- sticky 盒子与可用粘性视图矩形一样大或更大；
- Flexbox 或 Grid 把盒子拉伸到没有移动空间；
- 另一个图层绘制在它上方；
- 某个意外祖先创建了最近滚动容器。

这些都是约束计算的结果，并不意味着浏览器“忽略了”`position: sticky`。

粘性视图矩形与最近滚动口行为见 [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#sticky-pos)。
