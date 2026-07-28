# 视图端口单位

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/11-viewport-units

你知道吗? CSS 有类型吗?

你可能想使用的每一个值,比如 *24px* 或 *10%* 或 *#FF0000*,有一个类型。 也许是 `<length>` 或一个 `<color>` 或一个 `<angle>`,或其中的一个 [many other possible types](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Types).

我们 CSS 属性,同时接受特定类型的值。 `background-color` 接受一个 `<color>`,这样 `hsl(0deg 100% 50%)` 是一个有效的值,但是 `100%` 没有。

那个 `<length>` 类型是最常见的类型。 属性 `width` 或 `padding` 接受 `<length>` 值,包含如下单位: *px* 和 *em* 和 *rem*和更多模糊的 我们以后会覆盖,喜欢 *ch*.

它还包括: *viewport units*这个课程的主题。

有两个主要的景点单元: `vw` (视频)和 `vh` (维尤波特高度).

`1vw` 等于视图宽度的1%。 例如:

```css
.box {
  width: 10vw; /* 10% of the viewport width */
  height: 25vh; /* 25% of the viewport height */
}
```

我们可以用这些单位 `width` 和 `height`不过 *really* 酷的是,我们可以用它们 *any property that accepts `<length>` units*.

在这个游乐场里,我们用它来增加字母之间的距离:

视图端口单位有 [excellent browser support](https://caniuse.com/viewport-units):所有主要浏览器,甚至Internet Explorer,一路回IE 9!

> 深入挖掘
>
> 你可以学到更多 CSS在埃里克·贝利的精彩文章里 [“CSS is a Strongly Typed Language”](https://css-tricks.com/css-is-a-strongly-typed-language/).

## 移动高度问题

那个 `vh` 单元往往被用来解决一个令人烦恼的问题:确保某一元素的高度与景点完全相同。 无高无短.

不幸的是,它不完全工作 像你期望的移动。 为了理解原因,我们需要看看现代移动浏览器是如何工作的.

当一个页面在移动浏览器上加载时,它包括一个"扩展"的浏览器UI:地址栏高且可抓取,一系列按钮沿底部排列. 不过,一旦开始滚动,浏览器UI会滑走,为内容创造更多的空间:

![A screenshot of an iPhone browser, with the full browser UI. An annotation labels the height of the viewport as 635px](../../images/06_responsive_css_11_01_a_screenshot_of_an_iphone_browser_with_the_full_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_635px.png)

![A screenshot of an iPhone browser, with minimal browser UI. An annotation labels the height of the viewport as 750px](../../images/06_responsive_css_11_02_a_screenshot_of_an_iphone_browser_with_minimal_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_750px.png)

截图来自我iPhone X上的Safari,但Android上的Chrome也有类似效果.

当苹果公司首次推出这个"滑行"UI特性时, `vh` 单位是动态的:当UI滑走时,它会增长到与视图高度相匹配。 这导致了一些非常糟糕的经历,不过:在开始滚动时,元素的转变和大小的调整是出乎意料的,并导致了一些非常简陋的经历。

所以现在, `vh` 单位 **always refers to the largest possible height**在以上的例子中, `100vh` 将永远等于750px,即使页面首次加载,而视图端口实际上只有635px高.

如果设置一个元素 `100vh`因此,它不适合在屏幕上:

您可以在您的移动设备上, 在这个 URL 上尝试演示:

- . joshwcomeau.com/demos/全高音vh

我们该如何解决这个问题? 我们有一些选择:

1. 我们可以用一个 JS- 基于解决办法的改变方式
  
  页:1
  
  单位工作。 最受欢迎的解决办法是
  
  视图 - 单位 - 充填
  
  个人来说,除非你
  
  痷
  
  需要帮助
  
  页:1
  
  工作单位。 即使它今天完美地工作,它也可能在浏览器更新时破裂(并想象追踪那个bug会有多难!).
2. 我们可以使用
  
  基于百分率的技巧,我们在模块1中学到的
  
  ,将百分比调低,以便可以用于需要的地方。
3. 我们可以调整我们的设计,这样它们就不需要完全填满了。 固定高度的设计往往僵硬和片状;最好有一个没有如此严格的高度要求的流体设计.

那个 `vh` 单位仍然可以帮助, 但也许不应该使用 在这个确切的情况。

> 动态视图端口单位
>
> 因此,浏览器销售商意识到这个问题,他们一直在努力修复它!
>
> 我们可以使用几个新的单位:
>
> - 纵横
>
>   —小视港高度
> - 时间
>
>   — 大视港高度
> - 时间
>
>   ——动态视图端口高度
>
> 那个 `lvh` 单位工作像 `vh` 单位有;总是指 *full* 视图高度,一旦浏览器UI缩小.
>
> `svh` 总是指 *smaller* 高度,第一个显示页面加载时的高度。
>
> 终于 `dvh` 将随着视图高度的变化而动态调整。 这是我们的方式 `height: 100%` 替代作品。
>
> 当我最初创建这个课程时,这些单元只存在于极小比例的浏览器中. 我在2025年3月撰写这份更新报告时,这些单位已 [shipped in all major browsers](https://caniuse.com/viewport-unit-variants),94%的用户都可以使用!
>
> 还值得加一个 `vh` 其他6%的人倒闭 下面我建议今天使用视图单元:
>
> ```css
> .some-element {
>   height: 100vh; /* Fallback for legacy users */
>   height: 100dvh;
> }
> ```
>
> 不幸的是,我还没有机会 更新其余的课程。 所以,无论你看到我使用 `vh`假装我还加了一个 `dvh` 声明!

## 桌面滚动条问题

很遗憾 `vh` 并不是只有一个人有问题: `vw` 单位也不完美!

问题是: `vw` 指向视图宽度 *not counting the scrollbar*.

在移动中,这是好的,因为滚动条在内容上透明地浮动. 然而,在桌面上,滚动条通常占据自己的空间,在视图端口内. 确切的宽度取决于月台和造型.

这意味着如果我们设定一个要素 伸展到 `100vw`我们的卷轴是15px宽的, 我们最后会得到15px水平溢出:

你也可以这样 [view a live example](https://courses.joshwcomeau.com/demos/100vw) ,虽然这个问题只出现在桌面上(在移动,滚动条上不会占用任何宽度).

> 在 macOS 上启用滚动条
>
> 正如我们所见 [“Overflow” lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow#scroll),macOS对滚动条的处理与其他操作系统略有不同.
>
> 如果你使用一个带水平卷轴的设备, 像一个跟踪盘或一个神奇的鼠标, macOS会 *hide scrollbars by default*,并显示为需要时的半透明覆盖。
>
> 我们应该更新这一设置,使我们的经验与我们的用户相匹配。 可以在系统偏好中实现. 将“显示滚动条”设置为“永远” :
>
> ![A screenshot of the macOS settings, showing a “Show scroll bars” setting](../../images/06_responsive_css_11_03_a_screenshot_of_the_macos_settings_showing_a_show_scroll_bars_setting.png)

**Can we fix this?** 有点,但不是真的。

在早期的这一课中,我包括了 JS 可以动态测量滚动条宽度的片段,并通过一个 CSS 变量。 不过,自从发表这个教训以来,我逐渐意识到这不是最好的主意. 这有几个原因:

1. 如果你使用"服务器侧渲染"在一个 JS 类似框架 React,将会有一个延迟 之前 JS 运行,意味着该值一开始不会被定义,有可能打破布局.
2. 如果页面加载没有滚动条,但后来引入了一个(例如从网络获取数据后),滚动条宽度将不会被定义.
3. 虽然如此
  
  看来
  
  在大多数情况下我努力过的工作都相当顺利, 可能还有我从未遇到过的更多边缘情况。

这是一个不幸的,但说实话, **I don't really find the `vw` unit super useful.** 正如我们所得知的 [Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height),区块级元素将横向扩展,使得与基于百分比的高度相比,使用基于百分比的宽度更加容易.

我见过的常用案子 `vw` 是"破解"母容器, 但我有一个 [grid-based approach](https://courses.joshwcomeau.com/css-for-js/07-css-grid/15-full-bleed) 感觉更不黑了

我会包括我的 JS 下面的片段,但请小心使用:

> 遗产 JS 片断
>
> 以下是这个课程用来包含的内容, 显示如何动态计算滚动条宽度并将其存储在 CSS 变量 :
>

>
> 首先,我们需要计算滚动条的宽度. 我们可以这样表达:
>
> ```js
> const scrollbarWidth =
>   window.innerWidth - document.documentElement.clientWidth;
> ```
>
> `window.innerWidth` 是指视图宽度;它并不关心滚动条。 `documentElement.clientWidth`然而,它指的是文件内的可用空间。
>
> 举个例子: 假设我们的窗口是500px宽的, 我们的滚动条正在接受20px. `window.innerWidth` 将会是 `500`,以及 `clientWidth` 这将是480。 减去后,我们得到 `20`.
>
> 如果没有滚动条,或者滚动条是一个非屏蔽的覆盖, `scrollbarWidth` 将会是 `0`,因为我们的两个宽度值是相同的。
>
> 现在知道卷轴的宽度了 我们可以把它分配给 CSS 变量 :
>
> ```js
> document.documentElement.style.setProperty(
>   '--scrollbar-width',
>   scrollbarWidth + 'px'
> );
> ```
>
> 通过附加这个 CSS 变量为 `documentElement`,我们让它在全球普及(这与瞄准相同) `html` 输入 CSS).
>
> 在神奇的帮助下 `calc`我们可以合作 `vw` 不担心滚动条的单位 :
>
> ```css
> .wrapper {
>   width: calc(100vw - var(--scrollbar-width));
> }
> ```
>
> 我们甚至可以更进一步,通过分配 `calc` 对变量的表达式 :
>
> ```css
> html {
>   --full-width: calc(100vw - var(--scrollbar-width));
> }
>
> .wrapper {
>   width: var(--full-width);
> }
> ```
>
> 我们要确保设置 `--scrollbar-width` 尽快

## vmin 和 vmax 数据

还有两个精美的景点单元: `vmin` 和 `vmax`.

`vmin` 将提及 *shorter dimension*时 `vmax` 指更长的。 在一张肖像手机, `50vmin` 等同为 `50vw`但是在景观监视器上 `50vmin` 将等于 `50vh`.

这些单位很好,但老实说,我不觉得自己 经常联系他们。 如果他们有实际的日常使用案例, 我还没有发现它们。

**Update, January 2024:** 我发现一个日常实用的案例! 我们可以用 `border-radius: 100vmax;` 来创造完美的圆角 无论元素大小 我们来掩护 [later in the course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.02-circular-radius).
