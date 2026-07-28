# 稳定且高效的滚动

良好的滚动体验主要来自稳定布局、可预测的目标位置，以及主线程上的少量工作。

## 让锚点内容保持可见

片段导航和 `scrollIntoView()` 通常会把目标与滚动容器的起始边对齐，粘性页眉可能因此盖住它。可以给目标添加逻辑滚动边距：

```css
:where(h2, h3, [id]) {
  scroll-margin-block-start: var(--header-height, 5rem);
}
```

取值应同时包含页眉高度和舒适的视觉间距。只把它应用到真正可能成为目标的元素，不必无差别地应用到所有元素。

## 预留滚动条槽位

在使用经典滚动条的系统中，垂直滚动条首次出现时可能压缩内容宽度。可以在页面滚动盒上预留空间：

```css
html {
  scrollbar-gutter: stable;
}
```

当对称布局很重要时，`stable both-edges` 会在两个行内边缘预留匹配槽位：

```css
.centered-panel {
  overflow: auto;
  scrollbar-gutter: stable both-edges;
}
```

覆盖式滚动条可能不占布局空间，因此可见结果会随操作系统和用户设置变化。应同时测试覆盖式与经典滚动条模式。

旧代码常用 `overflow-y: scroll` 强制显示永久滚动条。这个回退既可能造成视觉噪声，也可能改变由哪个元素充当滚动容器。应优先使用 `scrollbar-gutter`，并把它应用到每个重要的嵌套滚动容器，因为该属性不会继承。

## 防止布局偏移

累积布局偏移（CLS）反映页面使用过程中发生的意外移动。偏移不仅影响指标，还可能让读者丢失阅读位置，甚至误触错误控件。

使用固有尺寸为媒体预留空间：

```html
<img
  src="/photos/harbor.webp"
  alt="Boats in a harbor at sunset"
  width="1600"
  height="900"
>
```

浏览器会根据 `width` 和 `height` 推导宽高比，而 CSS 仍可以让图片流式缩放：

```css
img {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

对于生成或远程媒体，应把尺寸与 URL 一起存储。如果最终比例未知，就预留一个明确的占位区域：

```css
.chart-slot {
  min-block-size: 18rem;
}
```

其他常见移动来源包括：

- 后备字体与最终字体的度量差异。
- 在已有内容上方插入广告、横幅或错误消息。
- 用会改变布局的属性制作动画，而不是使用 transform。
- 组件没有稳定的加载态或空状态。

不要仅仅为了减少偏移，就等所有请求结束后才显示整页。应尽可能渐进呈现有用内容，同时为每个稍后到达的区域预留合理尺寸。

## 保持阅读位置

浏览器会使用滚动锚定，在上方内容发生变化时稳定当前可见区域。通常应保留这一默认行为。专用容器如果确实需要退出，应缩小范围：

```css
.live-log {
  overflow-anchor: none;
}
```

全局关闭锚定会让异步插入更具干扰性。实时日志或聊天可以自行管理“跟随最新内容”的行为，普通文章则应保留浏览器默认值。

## 避免滚动处理器成为瓶颈

滚动事件可能高频触发。视觉效果应优先使用 CSS，判断可见性阈值则优先使用 `IntersectionObserver`。如果 JavaScript 必须响应滚动：

- 保持处理器精简。
- 使用 `requestAnimationFrame` 调度视觉读写。
- 避免在循环中交替读取和写入布局。
- 当处理器绝不会调用 `preventDefault()` 时使用被动监听器。
- 在有代表性的设备上使用性能工具测量。

```js
let framePending = false;

window.addEventListener(
  'scroll',
  () => {
    if (framePending) return;
    framePending = true;

    requestAnimationFrame(() => {
      document.documentElement.dataset.scrolled =
        window.scrollY > 0 ? 'true' : 'false';
      framePending = false;
    });
  },
  { passive: true },
);
```

如果粘性定位、滚动捕捉、容器查询或交叉观察器能够直接表达所需行为，那么最好的优化仍然是避免每帧运行 JavaScript。
