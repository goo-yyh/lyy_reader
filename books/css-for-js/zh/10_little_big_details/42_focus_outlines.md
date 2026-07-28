# 焦点大纲

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.03-focus-outlines

那个 `outline` 属性有点狡猾。

当我们将大纲样式应用于非交互元素时, 如 `<div>` 或一个 `<p>`基本上它就像一个边界。 它需要坚固的颜色和坚硬的边缘.

非交互性大纲会在所有浏览器和设备上看起来一样,就像边框一样.

当我们集中精力 *interactive* 不过,我们处理的是浏览器特有的“焦点大纲”。 本提纲受下列因素控制: `outline` 财产也是,但它是一个根本不同的野兽。

## 自定义焦点大纲

如果换个地方怎么办? `outline-color` 焦点大纲的属性?

试试你自己:

如果你使用Chrome,你应该看到一个“焦点轮廓”,但使用红色而不是蓝色。

然而,在Firefox和Safari上,这个财产没有效果.

那个 `outline-color` 属性是 [broadly supported](https://caniuse.com/outline),但这种支持是有关 *typical* 大纲。 不是重点提纲。

是否有一种方法“强制”重点提纲来像典型提纲那样行事,以便我们能够应用自定义的颜色? 我们可以,但我们也许不应该。

是这样的:

```html
<style>
  a:focus {
    outline: 2px solid red;
  }
</style>

<a href="/">Typical link</a>
```

具体而言,通过设置 `outline-style` 改为: `solid` 输入 `outline` 简言之,我们超越焦点大纲, 代之以标准大纲。

**Here's why this is usually a bad idea, though:** 重点提纲是一项经过试验的和真实的公约,用户已经预料到了。 默认的样式可立即识别为焦点指标。 非焦点轮廓看起来更像是边界,人们不把边界与焦点联系起来. 这是我对此事的看法,至少。

对于支持它的浏览器, 更改 `outline-color` 单独是一个快乐的妥协。 我们可以调整焦点指标 适应我们的应用的主题 而不从根本上改变它。 红色焦点纲要仍可视为焦点纲要.

正如我们在这个课程中多次说过的,我们应当对不同的人有不同的经历感到放心,只要每个人都有良好的经历. 我们还能用 `outline-color` 尽管并非所有浏览器都支持它,因为我们的应用程序无论是哪种方式都完全可用.
