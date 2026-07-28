# 滚动捕捉

CSS Scroll Snap 可以让滚动容器在用户停止滚动后，落在有意义的子元素位置。它适合图片画廊、分页面板、时间线，以及内容只对齐一部分时难以阅读的其他序列。

## 定义容器与目标

```html
<section class="gallery" aria-label="Featured photographs">
  <figure class="gallery__item">…</figure>
  <figure class="gallery__item">…</figure>
  <figure class="gallery__item">…</figure>
</section>
```

```css
.gallery {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(85%, 30rem);
  gap: 1rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 1rem;
  padding-inline: 1rem;
}

.gallery__item {
  scroll-snap-align: start;
}
```

`scroll-snap-type` 定义捕捉轴和严格程度：

- `x`、`y` 或 `both` 选择轴。
- `proximity` 会在目标足够接近时捕捉。
- `mandatory` 要求容器最终停在某个捕捉位置。

`scroll-snap-align` 决定子元素的哪一条边或中心与容器 snapport 对齐。`scroll-padding` 会在 snapport 内部预留空间，适合容器 padding 或覆盖在上方的控件。

## 谨慎选择严格程度

对于占满一屏的幻灯片，`mandatory` 可以显得很精确：

```css
.story-pages {
  block-size: 100dvh;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
}

.story-pages > section {
  min-block-size: 100dvh;
  scroll-snap-align: start;
}
```

但如果某个子元素比滚动视口更高，强制捕捉点可能让它的中间部分难以到达。只有在测试了每种项目和内容状态后才使用它。对于可变内容，`proximity` 是更安全的默认值，因为用户可以停在目标之间。

不要用捕捉阻止普通滚动，也不要强迫用户按固定顺序前进。原生滚动应保持可逆且可预测。

## 偏移与嵌套内容

单个项目可以增加目标边距：

```css
.gallery__item {
  scroll-snap-align: start;
  scroll-margin-inline: 0.5rem;
}
```

对于水平序列，应阻止项目收缩，并明确建立 overflow。嵌套垂直内容时，要确认滚轮和触摸手势到达预期滚动器；`overscroll-behavior` 可以限制边界传播，但过度限制也会让导航显得被困住。

## 交互与无障碍

滚动捕捉只提供对齐，不会自动提供轮播语义或控件。

- DOM 顺序应与视觉及阅读顺序一致。
- 为区域提供描述性内容和无障碍名称。
- 确保键盘用户可以到达可交互项目。
- 如果屏幕外项目难以发现或遍历，应提供上一项/下一项按钮。
- 保持焦点可见；聚焦屏幕外后代时，应让它进入视图。
- 不要自动切换关键内容。
- 测试缩放、长翻译、大号文字、触摸、触控板、滚轮和键盘输入。

如果控件调用 `scrollIntoView()`，不要为要求减少动态效果的用户强制平滑移动：

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

target.scrollIntoView({
  inline: 'start',
  block: 'nearest',
  behavior: reduceMotion ? 'instant' : 'smooth',
});
```

程序化滚动停下时，滚动捕捉仍会生效。控件还应通过文字、状态或位置呈现当前项目，不能只靠动态效果传达。

## 排查问题

没有发生捕捉时，检查：

1. 目标元素是否真的可以滚动并产生 overflow。
2. `scroll-snap-type` 是否写在该滚动容器上。
3. 子元素是否定义了 `scroll-snap-align`。
4. 项目是否足够大且间距足够，能产生不同位置。
5. 手势是否被祖先或嵌套滚动器接收。
6. 动态内容是否在捕捉位置确定后改变了尺寸。

具体滚动物理由浏览器控制。CSS 只定义可用目标与严格程度，并不提供自定义惯性曲线。
