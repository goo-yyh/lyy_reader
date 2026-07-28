# 全出血布局

长篇内容在较窄的列中更容易阅读，但图片、图表和提示框有时需要更大空间。

![An article constrained to one readable column](../../images/08_css_grid_14_01_a_blog_layout_with_a_single_large_column.png)

![An article with selected elements extending wider](../../images/08_css_grid_14_02_a_blog_layout_with_a_single_large_column.png)

与其给每个例外项目分别设置宽度和外边距，不如一次定义共享的正文边界和全出血边界。

## 四线文章网格

```html
<article class="article">
  <h1>Designing with constraints</h1>
  <p>Ordinary paragraphs use the readable content measure.</p>
  <figure class="full-bleed">
    <img src="diagram.png" alt="A system diagram" />
    <figcaption>The diagram uses the available page width.</figcaption>
  </figure>
  <p>The next paragraph returns to the content measure.</p>
</article>
```

```css
.article {
  --gutter: clamp(1rem, 4vw, 3rem);
  --measure: 42rem;

  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--gutter), 1fr)
    [content-start] minmax(0, var(--measure))
    [content-end] minmax(var(--gutter), 1fr)
    [full-end];
}

.article > * {
  grid-column: content-start / content-end;
}

.article > .full-bleed {
  grid-column: full-start / full-end;
}

.article img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

两条外侧轨道会平分额外空间，并且不会小于响应式沟槽。中间轨道最多增长到阅读宽度，在必要时可以缩小到零。

命名网格线把定位转化为含义：普通子元素使用 `content`，特定子元素使用 `full`。

## 视口边缘还是容器边缘

这个模式会延伸到 `.article` 的边缘，并不会自动延伸到视口。文章可能位于应用外壳内部，因此这通常正是需要的行为。

如果某一区块确实需要占满视口宽度，应把它当成另一项独立约束：

```css
.viewport-bleed {
  position: relative;
  inset-inline-start: 50%;
  width: 100vw;
  margin-inline-start: -50vw;
}
```

在某些环境中，视口单位会包含滚动条空间，从而造成横向溢出。如果目标边界是已知容器，应优先使用共享 Grid 模式。

## 增加一档更宽的区域

布局还可以在正文和全宽之间定义一层 `wide` 范围：

```css
.article {
  display: grid;
  grid-template-columns:
    [full-start] minmax(1rem, 1fr)
    [wide-start] minmax(0, 8rem)
    [content-start] minmax(0, 42rem)
    [content-end] minmax(0, 8rem)
    [wide-end] minmax(1rem, 1fr)
    [full-end];
}

.article > * {
  grid-column: content;
}

.article > .wide {
  grid-column: wide;
}

.article > .full-bleed {
  grid-column: full;
}
```

当起止网格线共享同一基础名称时，`grid-column: content`、`wide` 或 `full` 会使用对应的一对线。

## 沟槽与窄屏

![A narrow article without sufficient gutter](../../images/08_css_grid_14_03_screenshot_from_a_smaller_window_with_no_padding.png)

![A narrow article with a readable gutter](../../images/08_css_grid_14_04_screenshot_from_a_smaller_window_with_padding.png)

沟槽本身就是轨道，因此全出血子元素会跨过它们。如果图片只需要比正文宽，同时仍保留页面内边距，应使用 `wide` 层，而不是 `full`。

也可以让全出血包装器到达边缘，而题注保留内边距：

```css
.full-bleed figcaption {
  max-width: var(--measure);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
```

## 重要的直接子元素规则

只有 `.article` 的直接子元素才能被分配到它的网格线。如果内容渲染器为每个区块增加包装器，真正的网格项目就是包装器。

可以让包装器携带定位类，也可以在直接拥有内容区块的包装器上建立 Grid。`display: contents` 虽能移除包装盒，但存在语义和无障碍注意事项，不应成为默认逃生通道。

## 溢出检查

全出血会刻意改变水平边界，因此需要测试：

- `320px` 视口；
- 长代码与不可断行 URL；
- 缺少内在尺寸的图片；
- 嵌套的图像和题注；
- 页面缩放与不同书写方向。

网格只负责规定内容可以去哪里；各个媒体仍需要 `max-width: 100%`，或一个刻意设置的局部滚动器。
