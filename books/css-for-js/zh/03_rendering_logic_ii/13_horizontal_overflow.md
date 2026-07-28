# 横向溢出

横向溢出既可能是有意设计的控件，例如媒体横栏或宽数据表，也可能是让页面内容漂出屏幕的缺陷。两种情况需要不同处理方式。

![可横向滚动的媒体横栏](../../images/03_rendering_logic_ii_13_01_horizontal_overflow.gif)

## 构建有意的横向滚动栏

用 Flexbox 让项目保持在同一行，并把滚动放在一个有名称、可聚焦的区域上：

```html
<section
  class="media-rail"
  tabindex="0"
  aria-label="Featured illustrations"
>
  <figure class="media-card">
    <img src="/images/illustration-1.jpg" alt="Mountain at sunrise">
    <figcaption>Sunrise</figcaption>
  </figure>
  <figure class="media-card">
    <img src="/images/illustration-2.jpg" alt="Forest path">
    <figcaption>Forest</figcaption>
  </figure>
  <figure class="media-card">
    <img src="/images/illustration-3.jpg" alt="Waves near a cliff">
    <figcaption>Coast</figcaption>
  </figure>
</section>
```

```css
.media-rail {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 8px;
  scroll-snap-type: inline proximity;
  overscroll-behavior-inline: contain;
}

.media-card {
  flex: 0 0 min(18rem, 80%);
  margin: 0;
  scroll-snap-align: start;
}

.media-card img {
  display: block;
  width: 100%;
  height: auto;
}

.media-rail:focus-visible {
  outline: 3px solid royalblue;
  outline-offset: 2px;
}
```

`flex: 0 0 ...` 防止卡片收缩到一个 viewport 内；`overflow-x: auto` 让多出的行内空间可以通过滚动访问。滚动吸附只是增强功能，不能取代正常滚动。

如果横栏内部的控件已经提供键盘访问，额外的 `tabindex` 可能没有必要。应测试真实的键盘和辅助技术行为，而不是机械地添加焦点停靠点。

对于宽数据表，应保留真实 table 标记，并在外部包装：

```html
<div class="table-scroller" tabindex="0" aria-label="Quarterly revenue">
  <table>
    <!-- caption, headings, and data cells -->
  </table>
</div>
```

```css
.table-scroller {
  max-width: 100%;
  overflow-x: auto;
}
```

## 行内内容与 `white-space`

行内或 inline-block 项目通常会换行。`white-space: nowrap` 可以让它们保持一行：

```css
.tag-strip {
  overflow-x: auto;
  white-space: nowrap;
}

.tag-strip > * {
  display: inline-block;
}
```

只有当单行确实属于界面设计时才使用它。给普通正文设置 `nowrap` 会制造不必要的溢出，并损害缩放或窄屏布局。

## 常见意外原因

### 带纵向滚动条的页面中使用 `100vw`

viewport 单位可能包含滚动条沟槽，导致子元素略宽于文档内容区：

```css
.page-section {
  width: 100%;
  /* Prefer this to width: 100vw for ordinary page sections. */
}
```

### 不可断开的内容

```css
.user-content {
  overflow-wrap: anywhere;
}

pre {
  max-width: 100%;
  overflow-x: auto;
}
```

URL、哈希和代码要么允许换行，要么拥有独立且有意设计的滚动器。

### 媒体固有尺寸或固定尺寸

```css
img,
video,
svg {
  max-width: 100%;
  height: auto;
}

.legacy-widget {
  width: min(40rem, 100%);
}
```

### Flex 与 Grid 最小尺寸

Flex 和 Grid 项目可能因为内容的自动最小尺寸而拒绝收缩：

```css
.main-column {
  min-width: 0;
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 18rem;
}
```

### 偏移、transform 与负 margin

移到盒子外部的装饰可能扩大可滚动溢出。可以用 `overflow: clip` 裁剪具体装饰组件，或把变换后的装饰放在有意设计的裁剪容器内。在找到来源之前，不要先隐藏整个文档的溢出。

## 找到肇事元素

在 DevTools 中运行下面的脚本，列出视觉矩形超出文档行内 viewport 的元素：

```js
const viewportWidth = document.documentElement.clientWidth;

const offenders = [...document.querySelectorAll('body *')]
  .filter((element) => {
    const rect = element.getBoundingClientRect();
    return rect.left < -0.5 || rect.right > viewportWidth + 0.5;
  })
  .map((element) => ({
    element,
    rect: element.getBoundingClientRect(),
  }));

console.table(offenders);
```

列表可能包含有意横向滚动区域中的合法后代。应从外层异常元素向内排查，并检查计算宽度、最小尺寸、transform 和 margin。

不要把下面的写法当作第一选择：

```css
html,
body {
  overflow-x: hidden;
}
```

它只会掩盖症状，还可能裁剪焦点指示器或必要内容、制造滚动副作用，并让真正缺陷更难定位。

## 验证

应在窄屏、200% 文字缩放、长本地化字符串，以及永久显示滚动条的环境中测试。确认：

- 有意设计的横栏能够被访问和操作；
- 普通页面内容不需要横向滚动；
- 焦点指示器没有被裁剪；
- 无需精确指针手势也能获得全部信息。
