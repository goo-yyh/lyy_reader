# 字体堆栈

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/07-font-stacks

那个 `font-family` 财产就是我们如何改变特定元素的字体(及其子孙,因为财产是可继承的)。

奇怪的是,它通常被赋予多个逗号分隔值:

```css
.title {
  font-family: 'Lato', Futura, Helvetica, Arial, sans-serif;
}
```

这是一种"首选列表". 我们给了浏览器一个我们要使用的字体列表,按优先排序. 理想的是,它会选择第一个,但是如果它没有可用的话,它可以使用第二个,或者第三个,或者第四个.

列表中的最后一个字体应该总是字体的"类别",比如 `serif`, `sans-serif`, `monospace`,或 `cursive`。这将确保如果没有其他选项,浏览器将使用该类别的默认字体。

字体可以不可用,原因有两个:

- 字体没有安装在用户的设备上.
- 该字体为网页字体,尚未下载.

虽然每个操作系统都有数十个字体,但只有一小撮可以"普遍"使用. 字体类 :

- 参数
- 库里尔New
- 格鲁吉亚
- 韦尔达纳
- 塔霍马
- 新罗马时代

有用网站 [CSS Font Stack](https://www.cssfontstack.com/) 显示每个字体在Windows和macOS之间有多常见。 比如说, *Calibri* 可在83%的Windows设备上使用,但只有39%的macOS设备。 甚至Arial这样的历史标准字体也无法100%的用户使用.

因此一个字体堆栈的目标是提供浏览器可以选择的字体菜单,确保每个用户看到一个可接受的字体,没有人看到(通常相当丑陋)默认的serif浏览器字体.

> 各种设备的一致经验
>
> 你可能会想,我们不想 *all* 要查看完全相同的字体吗 ? 为什么我们要指定一个可能的字体列表? 这不会导致不一致的经历吗?
>
> 事实上,字体可以成为品牌特征的重要组成部分。 Airbnb委托他们自己的字体, [Cereal](https://www.itsnicethat.com/news/airbnb-cereal-typeface-font-dalton-maag-graphic-design-150518)我想他们想确保所有用户都看到
>
> 不幸的是,我们并没有真正生活在一个 我们可以保证这种事情的世界。 随着我们在未来的教训中吸取教训,优化最佳用户体验可以指用字体做出一些牺牲.

## 系统字体堆栈

近年来一个上升的趋势是使用"系统字体堆栈". 这是一组字体, 默认为每个平台最漂亮的默认选项 。

看起来是这样的:

```css
p {
  font-family:
    -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui,
    helvetica neue, helvetica, Ubuntu, roboto, noto, arial, sans-serif;
}
```

这字体真多!

多年来,macOS上的默认系统字体发生了变化. 我写这个的时候 macOS和iOS都使用 ["San Francisco" font](https://developer.apple.com/fonts/). `-apple-system` 和 `BlinkMacSystemFont` 是当前系统字体的别名。 `avenir next` 和 `avenir` 是以往版本macOS的字体。

当一个运行Windows 10的用户访问我们的应用程序时,浏览器将无法识别前4个选项,但它 *will* 识别 Segoe UI——在我写这个时, Segoe UI是Windows 10 中的默认系统字体.

系统字体堆栈很好,因为它自动匹配用户设备的常规,就像无线电按钮或选择标记一样. 现代操作系统使用设计精良的字体,所以我们的应用不会在化妆品上受苦.

也有用于serif和单空间字体的系统字体堆栈. 找到完整的一组 [systemfontstack.com](https://systemfontstack.com/).

以下是在Windows 10和macOS Big Sur中渲染的同一页的例子,使用sarif和sans-serif字体堆栈:

![](../../images/07_typography_and_media_07_01_pokemon_windows.png)

![](../../images/07_typography_and_media_07_02_pokemon_macos.png)

你当然可以 [view this live on your own machine](https://codepen.io/joshwcomeau/pen/XWMdrBv) 来查看您的系统字体。

> CSS 救援的变数!
>
> 关于系统字体堆栈的工作, CSS 变量让生活变得更美好:
>
> ```css
> html {
>   --font-sans-serif:
>     -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui,
>     helvetica neue, helvetica, Ubuntu, roboto, noto, arial, sans-serif;
>   --font-serif:
>     Iowan Old Style, Apple Garamond, Baskerville, Times New Roman,
>     Droid Serif, Times, Source Serif Pro, serif, Apple Color Emoji,
>     Segoe UI Emoji, Segoe UI Symbol;
>
>   /* Set a global default */
>   font-family: var(--font-sans-serif);
> }
>
> /* Apply different fonts as needed */
> p {
>   font-family: var(--font-serif);
> }
> ```
