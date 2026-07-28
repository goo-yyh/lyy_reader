# Flexbox 常用模式

下面的模式综合运用了本模块的尺寸、对齐与布局交互规则。阅读实现前，可以先根据需求独立尝试。

## 圣杯页面布局

经典的圣杯布局由页头和页脚包围一个弹性中间区域，中间包含导航、主内容和相关信息侧栏。

```html
<div class="page">
  <header class="site-header">Site header</header>
  <div class="middle">
    <nav class="primary-nav" aria-label="Primary">
      Navigation
    </nav>
    <main class="article">Main content</main>
    <aside class="related">Related information</aside>
  </div>
  <footer class="site-footer">Site footer</footer>
</div>
```

```css
.page {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.site-header,
.site-footer {
  flex: none;
}

.middle {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

.primary-nav,
.related {
  flex: 0 0 12rem;
}

.article {
  flex: 1 1 auto;
  min-width: 0;
}

@media (max-width: 48rem) {
  .middle {
    flex-direction: column;
  }

  .primary-nav,
  .related {
    flex-basis: auto;
  }
}
```

外层 Flex 列让中间区域在内容较少时填满视口，同时允许页面随内容增高。内层 Flex 行为两条侧栏分配固定基准尺寸，把剩余空间交给正文。断点会改变布局关系，而不是强迫三栏变得窄到无法阅读。

如果中间区域本身必须成为固定高度、内部滚动的应用视口，应保留 `min-height: 0`，并把 `overflow: auto` 设置到真正需要滚动的子元素。普通文档页面则应让文档自然滚动。

## 粘性侧边栏

默认的 `align-items: stretch` 可能让侧边栏与文章同高，交叉轴上没有可供粘性定位移动的空间。应覆盖侧边栏自身的对齐：

```html
<section class="article-layout">
  <nav class="article-nav" aria-label="On this page">
    <a href="#one">Section one</a>
    <a href="#two">Section two</a>
  </nav>
  <main class="article">
    <h1>Article title</h1>
    <section id="one">
      <h2>Section one</h2>
      <p>Long article content.</p>
    </section>
    <section id="two">
      <h2>Section two</h2>
      <p>More long article content.</p>
    </section>
  </main>
</section>
```

```css
.article-layout {
  display: flex;
  align-items: stretch;
  gap: 2rem;
}

.article-nav {
  flex: 0 0 14rem;
  align-self: flex-start;
  position: sticky;
  top: 1rem;
  max-height: calc(100dvh - 2rem);
  overflow: auto;
}

.article {
  flex: 1 1 auto;
  min-width: 0;
}
```

`align-self: flex-start` 让导航保持内容高度。最大高度和内部溢出则避免较长的导航列表伸出视口。

粘性定位跟随最近的滚动祖先。如果某个祖先设置了 `overflow: auto`、`scroll`、`hidden` 或 `overlay`，应检查究竟哪个盒子成为粘性滚动容器，以及其中是否有足够移动空间。

## 让超宽项目保持居中

固定宽度图片在容器放得下时很容易居中：

![在 400px 容器中居中的 300px 猫咪图片](../../images/05_flexbox_13_01_a_300px_wide_cat_image_centered_within_a_400px_wide_container.png)

即使图片比容器更宽，`align-self: center` 仍能让它保持几何居中：

![在 200px 容器两侧等量溢出的 300px 猫咪图片](../../images/05_flexbox_13_02_a_300px_wide_cat_image_centered_within_a_200px_wide_container_sticking_out_from_both_ends_evenly.png)

```html
<section class="figure">
  <p>This is a cat:</p>
  <img src="/images/cat.jpg" alt="A cat looking at the camera" />
</section>
```

```css
.figure {
  inline-size: 12.5rem;
  display: flex;
  flex-direction: column;
  overflow: visible;
}

.figure img {
  display: block;
  inline-size: 18.75rem;
  max-inline-size: none;
  align-self: center;
}
```

Flex 列的交叉轴就是行内轴。居中对齐让图片中心与容器中心重合，因此溢出会均匀分布在两侧。

这种模式有意要求溢出可见；靠近视口边缘时，它可能导致整个页面水平滚动。它适合明确的视觉编排，不应代替响应式媒体。大多数内容图片仍应使用 `max-inline-size: 100%`。

## 复习问题

针对每种模式，请指出：

1. Flex 容器及其直接 Flex 项目；
2. 每一层嵌套的主轴与交叉轴；
3. 哪个项目提供基准尺寸；
4. 正自由空间或负自由空间流向哪里；
5. 哪项最小、最大、溢出或定位规则限制了结果。

如果其中任何一项不清楚，应先检查那层关系，再添加新的声明。
