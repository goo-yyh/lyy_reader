# 平滑滚动

片段链接本身已经提供了可靠的页内导航：

```html
<a href="#chapter-3">Skip to chapter three</a>

<h2 id="chapter-3">Chapter Three</h2>
```

激活链接后，浏览器会更新 URL 片段，并把目标移入视口。CSS 可以让这一动作连续发生，而不是瞬间跳转：

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

当用户要求减少动态效果时，媒体查询会保留默认的即时移动。平滑滚动属于渐进增强：即使浏览器不执行动画，或用户代理选择忽略该请求，导航仍然有效。

`scroll-behavior` 会影响相关滚动容器中的程序化滚动和导航触发的滚动，但不会改变滚轮、触控板、触摸手势或键盘滚动的物理响应。用自定义效果接管这些原生交互通常会降低用户控制感，应当避免。

## 把动态节奏交给用户代理

CSS 不提供平滑滚动时长和缓动曲线的控制。这种限制反而有益：滚动的作用是传达起点和终点之间的空间关系，它应保持熟悉，也不应延迟用户访问内容。

如果固定或粘性页眉会盖住目标，应偏移目标位置，而不是用 JavaScript 计算坐标：

```css
:where(h2, h3, [id]) {
  scroll-margin-block-start: 5rem;
}
```

逻辑属性 `scroll-margin-block-start` 能适配不同书写模式，并在元素滚动到视图中时生效。

## 从 JavaScript 发起滚动

滚动到坐标时使用 `scrollTo`：

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

window.scrollTo({
  top: 0,
  left: 0,
  behavior: reduceMotion ? 'instant' : 'smooth',
});
```

目标是某个元素时使用 `scrollIntoView`：

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;
const target = document.querySelector('#validation-summary');

target?.scrollIntoView({
  block: 'start',
  behavior: reduceMotion ? 'instant' : 'smooth',
});
```

滚动与焦点是两件事。如果表单校验把视口移到错误摘要，应让摘要能够以编程方式获得焦点，并主动聚焦它，使键盘和辅助技术用户到达同一位置：

```html
<div id="validation-summary" tabindex="-1">
  Please correct the highlighted fields.
</div>
```

在确实需要移动焦点时，滚动后调用 `target.focus({ preventScroll: true })`。不要仅仅因为内容发生滚动就改变焦点。

## 客户端导航

全局平滑滚动可能与路由器的滚动恢复冲突。本应恢复到页面顶部的客户端导航可能会缓慢穿过整份长文档，而前进、后退时的位置恢复也可能变得出乎意料。

优先遵循以下顺序：

1. 普通片段链接保持原生行为。
2. 只在确实有助于理解位置变化时应用 CSS 平滑滚动。
3. 页面导航的滚动恢复交给路由器。
4. 只有目标无法用链接表达时才使用 JavaScript。
5. 每条代码路径都尊重减少动态效果的偏好。

如果 JavaScript 拦截片段链接，就还必须保留 URL 历史、键盘行为、焦点和无 JavaScript 回退。原生锚点配合 CSS 通常能以更少的故障模式解决问题。
