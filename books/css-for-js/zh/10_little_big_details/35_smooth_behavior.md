# 平滑行为

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.01-smooth-scrolling

有些问题以前很困难 JavaScript 问题,但现在容易 CSS 问题 平滑滚动是其中之一。

就背景而言,让我们想象一下,我们 HTML 看起来像这个:

```html
<h2 id="chapter-2">Chapter Two</h2>

<a href="#chapter-3">Skip to Next Chapter</a>

<p><!-- Content excluded --></p>
<p><!-- Content excluded --></p>
<p><!-- Content excluded --></p>
<p><!-- Content excluded --></p>

<h2 id="chapter-3">Chapter III</h2>
```

当用户点击"Skip to Next Chapter"的链接时,会将其向下滚动,这样"Chapter III"标题就位于视图端口的顶端.

默认情况下,这一过程是即时的. 用户被传送到新地点。 但是如果我们能平滑下来呢?

举个例子 从这个课程平台上拍下来的

我们能在1号站台上全网进行 CSS 声明 :

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

一定要把房子盖在后面 `prefers-reduced-motion` 媒体查询;快速滚动动画正是某些人可能遇到问题的动作类型.

平滑滚动默认已禁用 。 默认值 `scroll-behavior` 属性是 `auto`,将用户跳转到新位置。

> 卷卷劫机
>
> 在这个教训中,我们专注于 *action-driven scrolling* ——用户点击链接或按钮,浏览器将它们带到合适的地方.
>
> 您可能想知道如何实施更广泛的平滑滚动, 这样当用户通过页面滚动时, 就会使用平滑效果 。
>
> **This is known as “scroll-jacking”, and it's never a good idea.** 大多数人 *hate* 当一个网站改变其向上或向下滚动页面的感觉时。 感觉像是失控了
>
> 还有 *impossible* 做得不错。 你可能会为使用手指卷轴的人创造最自然的卷轴效果, 但同样的效果对使用鼠标轮子的人来说是可怕的。 使用的卷轴输入范围之广令人惊讶,它们都有不同的特点。 没有滑动的卷轴对所有人都有效。

> 浏览器支持
>
> 截止2024年9月,此属性可在所有主要浏览器中使用,并坐落在~95%的支持度. QQ
>
> 我觉得我们不需要担心浏览器会支持这样的功能。 平滑滚动是渐进增强的一个完美使用案例——在支持的浏览器上的人会有稍有改进的经验,但该产品仍然可以完全用于使用Internet Explorer的人.
>
> 如果你们 *really* 需要普遍支持这一特点,a [battle-tested polyfill](https://github.com/iamdustan/smoothscroll) 当然存在。 你可以看到最新的支持 [on caniuse](https://caniuse.com/?search=scroll-behavior).

## 自定义滚动行为

`scroll-behavior` 不让我们调整滚动动画的长度或放松。 由浏览器和操作系统决定.

信不信由你 虽然 *I think this is a good thing.*

为了了解原因,我们需要了解平滑卷轴的意义。

在我看来,这不是真的 抛光或品牌。 这是一个可用性特征;平滑滚动提供了连续性,一种从你开始到降落地点的凝聚力感. 它防止了从点击链接到突然被传送到页面另一部分的偏执.

不过,我们并不希望用户有意识地注意滚动动画. 它应该作为一个潜意识的提示, 在背景中发生的事情。 通过不让开发者在逐个站点的基础上自定义平滑滚动,体验是一致和熟悉的. 这正是我们想要的

## 进入 JavaScript

有时我们想从内部控制滚动位置 JavaScript。例如,当用户提交表格时,我们也许想要将用户滚动到页面的顶部:

```js
function handleSubmit(ev) {
  window.scrollTo(0, 0);
}
```

默认情况下, `scrollTo` 方法将继承其中指定的行为 CSS。如果你已经添加 `scroll-behavior: smooth` 页:1 `html` 标签, `window.scrollTo` 将自动光滑!

我们还可以手动指定滚动行为,使用此方法的长式版本:

```js
const prefersReducedMotion = getPrefersReducedMotion();

window.scrollTo({
  top: 0,
  left: 0,
  behavior: prefersReducedMotion ? 'auto' : 'smooth',
});
```

请注意,我们要首先检查用户是否表示倾向于运动; `getPrefersReducedMotion` 函数定义于 [“Animation Accessibility” lesson](https://courses.joshwcomeau.com/css-for-js/08-animations/12-accessibility#accessing-in-javascript)

## 滚动到视图

那个 `scrollTo` 方法需要像素值。 这有利于将用户滚动到页面的顶端,但如果你想滚动到某个特定元素中呢? 比如说,页的主要标题?

那个 `scrollIntoView` 方法对此是完美的:

```js
const prefersReducedMotion = getPrefersReducedMotion();

const target = document.querySelector('.title');

target?.scrollIntoView({
  behavior: prefersReducedMotion ? 'auto' : 'smooth',
});
```

喜欢 `scrollTo`, `scrollIntoView` 可以选择平滑滚动。 [Learn more about it on MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView).

(如果你没有看到) `?.` 之前的操作员叫做 [Optional Chaining operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining),这是一个美妙的添加 JS!)

## SPA 麻烦

如果你在单页应用程序中工作(例如: React app),您可能会注意到一些有平滑滚动的好奇行为.

例如,如果我能够在这个课程平台上平滑地滚动应用,在改变经验教训时,这就是经验:

在传统的服务器发送应用程序中,点击链接会装入全新的 HTML 文件,滚动位置立即重置到顶部。 不过在SPA中,导航发生客户端.

在这个课程平台上,当装入新课时,用户会被滚动到页面的顶端,但这种情况发生在内部 JS来啊! 所以当 JS 框架试图恢复滚动位置,模拟一个传统的服务器递归的应用程序,平滑滚动会遇到阻碍。

还有其他小问题。 例如,关闭一个全屏游乐场会触发一个奇怪的动画卷轴.

为了解决这些问题,我禁用全页的平滑滚动,逐个选择加入.

我们可以创造一个 `SmoothScrollTo` 对特定链接使用平滑滚动的组件 :

```js
function SmoothScrollTo({ id, children }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  function handleClick(ev) {
    // Disable the default anchor-clicking behavior
    // of scrolling to the element
    ev.preventDefault();

    const target = document.querySelector(`#${id}`);
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <a
      href={`#${id}`}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}
```

`usePrefersReducedMotion` 是一个 React 钩子是我制造的 用来进行减速动作检查 你可以在我的博客文章中了解更多 [Accessible Animations in React](https://www.joshwcomeau.com/react/prefers-reduced-motion/).

使用这种方法,我们可以非常精确地用我们的平滑滚动,同时仍然利用浏览器中固有的本土行为.

因为我们仍在制造 `<a>` 标签,其他一切仍按预期运作;链接可以在新标签中打开,页面甚至仍然工作 JS 已禁用(假设 React 应用程序为服务器端 。
