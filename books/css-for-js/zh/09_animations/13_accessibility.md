# 无障碍

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/12-accessibility

动画是用户体验的重要组成部分,但不是每个人都以同样的方式体验. 对有些人来说,某些类型的运动会引发身体症状,如恶心,头晕,以及疾病.

现代操作系统为此提供了一种补救办法:用户可以选择退出动画. 设置主要用于操作系统,但网站和网络应用程序现在可以访问该值,并用于我们 CSS 和 JS.

我们的职责是检查和尊重这一价值。 在这个教训中,我们会学会怎么做。

## 畸形障碍

人体由许多不同的系统组成, 负责调节和管理整个活物。 其中一种系统叫做 *vestibular system*它包括大脑的内耳和部分, 它管理着我们的平衡感。

你知道当你转得很快,让你头晕吗? 通过旋转,你在你的内耳中流淌液体,大脑利用该液体帮助它找出哪个方向是"上".

当你绕圈子旋转时,你的大脑从不同来源得到不兼容的信息:你的耳光在声称一件事,而你的眼睛在声称另一件事。 这种不和是超级不和和不愉快的.

对大多数人来说,除非你有意试图混淆这个系统,它会正常工作,你可以在一生中移动,相信它会让你站稳脚跟. 但对于其他人来说,这种系统并不总是值得信赖的——一种前庭障碍导致后庭系统为大脑提供不良信息.

最常见的症状是 *vertigo*突然,有人会觉得 引力把他们拉向了错误的方向 这只是前庭障碍的一种表现方式。

令人作呕的是,动画可以引发一些人,导致一系列不愉快的副作用:眩晕,眩晕,恶心,头痛,忧郁. 感觉好像我们的网站 正在伸手和旋转的人 在他们的办公椅。

据估计,在美国,高达35%的40岁以上成年人曾经历过某种形式的机能障碍,5%的人报告了慢性问题(例如:[source](https://vestibular.org/understanding-vestibular-disorder)).

我们开发动画时不应该忘记这些人.

## 选择退出动画

几年来,操作系统一直让用户请求获得无运动体验,典型的是在无障碍环境下:

![Screenshot of the macOS accessibility settings](../../images/09_animations_13_01_screenshot_of_the_macos_accessibility_settings.png)

令人高兴的是,这个设置现在存在于所有主流操作系统中,包括桌面(macOS 10.12+,Windows 7+,Linux)和移动(iOS,Android 9+). 可以google"减少动画[操作系统]]",为你的设备找到具体指令.

最初,这个设置是完全由操作系统使用的;当框被勾选时,macOS会禁用动作重动画,比如在最小化/最大化窗口时的"基因"动画.

Apple 添加了一个媒体查询, Safari 可以用来钩入此设置 : `prefers-reduced-motion`. 之后的几年中,其他浏览器和操作系统也纷纷效仿. 今天,我们... [browser support is very good](https://caniuse.com/?search=prefers-reduced-motion).

对使用Internet Explorer的人来说, 我们将以某种方式来构建事物,这样如果功能不支持,动画将默认被禁用.

### 进入 CSS

如果说他们要求减员,我们可以使用媒体查询:

```css
.fancy-box {
  width: 100px;
  height: 100px;
  transform: scale(1);
  transition: transform 300ms;
}

.fancy-box:hover {
  transform: scale(1.2);
}

@media (prefers-reduced-motion: reduce) {
  .fancy-box {
    transition: none;
  }
}
```

如果他们已经勾选了"减动画"的复选框, `prefers-reduced-motion` 将设定为 `reduce`编辑 CSS 将应用媒体查询的规则,从而阻碍我们的过渡 `.fancy-box` 选择器。

在此情况下,我们从一个动画被启用的地方开始,并根据媒体的查询来明确使其失效. 一个更好的心理模型是思考反面:开始 **without animations**,如果用户愿意,则启用:

```css
.fancy-box {
  width: 100px;
  height: 100px;
  transform: scale(1);
  /* No more `transition` here! */
}

.fancy-box:hover {
  transform: scale(1.2);
}

@media (prefers-reduced-motion: no-preference) {
  .fancy-box {
    transition: transform 300ms;
  }
}
```

说清楚 `no-preference` 是默认值。 如果用户从未调整过无障碍环境 `prefers-reduced-motion` 将设定为 `no-preference`.

通过切换它,以便 `transition` 从媒体查询中设定,我们确保动画被禁用 *by default* 用于不支持此属性的浏览器/设备上的用户。 浏览器忽略 CSS 在未经确认的媒体查询中, 所以它就像这个 `transition` 他们并不存在。

> 全球不设档动画
>
> 你可能想知道:为什么逐个这样做? 我们就不能禁用所有全球动画 对于选择退出动画的人?
>
> 我见过有些人分享一个片段,
>
> ```css
> @media (prefers-reduced-motion: reduce) {
>   * {
>     animation-duration: 0.01ms !important;
>     animation-iteration-count: 1 !important;
>     transition-duration: 0.01ms !important;
>     scroll-behavior: auto !important;
>   }
> }
> ```
>
> 这通过减少所有动画 本质上是即时的,并使用 `!important` ,以确保该值覆盖其他一切。 `0.01ms` 选择代替 `0ms` 因为一些较老的浏览器将0毫秒视为falsy/null值.
>
> 我建议不要这样,原因有几方面:
>
> 1. 它不会帮助人们使用旧浏览器/操作系统,因为动画默认会启用,如果
>
>   偏好减少动作
>
>   媒体查询不支持。
> 2. 这种方法实际上可以反射 并造成快速的,令人晕眩的运动,如果确定 JS 动画库(如. React 春)为用.
> 3. 我们不一定想禁用
>
>   全部
>
>   动画. 下面更多关于这一点。
>
> 最好的办法就是定期测试我们的产品, 并启用“优先减量运动”的设置,

### 进入 JavaScript

上面显示的媒体查询对完全从内部进行的动画很有效 CSS (如过渡,键框动画). 但是,有许多类型的动画不能完全通过 CSS:

- 动画运用春物理.
- 涉及光标坐标、滚动位置或其他“环境”因素的动画。
  
  *
- HTML5 Canvas动画.
- 某些类型的 SVG 动画.

幸运的是,我们可以从内部获取媒体查询的价值 JS。这里有一个片段:

```js
function getPrefersReducedMotion() {
  const mediaQueryList = window.matchMedia(
    '(prefers-reduced-motion: no-preference)'
  );

  const prefersReducedMotion = !mediaQueryList.matches;

  return prefersReducedMotion;
}
```

此函数将返回 `true` 如果用户倾向于减少运动(已勾选“减少运动”复选框), *or* 他们用的是更老的浏览器 我们不知道他们真正喜欢的是什么 如果它回来了 `false`,这意味着用户没有偏好,我们应该启用我们的动画.

我们还可以使用事件听众来更新这个值当它改变时:

```js
const mediaQueryList =
  window.matchMedia('(prefers-reduced-motion: no-preference)');

let prefersReducedMotion = getPrefersReducedMotion();

// Update the variable whenever the value changes:
mediaQueryList.addEventListener('change', () => {
  prefersReducedMotion = getPrefersReducedMotion();
});
```

当用户切换其操作系统中的"Reduce Movement"复选框时,这个收听器会开火.

我们想聆听这个事件,因为我们想当用户切换框时立即终止动画,即使页面已经加载 / 该动画正在进行中.

### 进入 React

如果您想要在您的 React 应用程序, 您可以根据此程序创建自定义钩子 JS 逻辑

有一些警告,特别是围绕服务器侧渲染. 我写了一篇关于这个话题的博客文章, [“Accessible Animations in React”](https://joshwcomeau.com/react/prefers-reduced-motion/#the-hook)检查出来,如果你是一个 React 开发者!

## 动作对动画

并非所有动画都涉及运动. 例如,我们可能会在元素的文字颜色中淡出一些东西,或者改变元素的文字颜色. 动画里没有动画

我读过与有骨骼紊乱症的人的访谈,最常见的触发器往往是相当细致的运动:例如多层次的截面动画,或者全页的过渡. 大扫荡运动.

我们是否要禁用 *all* 动画? 还是只有那些有重大运动的?

我没有足够的专家能够提供明确的答案,但我可以分享我是如何思考这个问题的。

如果一个元素移动的像素超过几个,我会使用这个课中讨论的技术来禁用它. 如果一个元素的不透明 改变的方式可以 *suggest* 移动(如多个元素之间的交错淡出),我也会禁用它. 但我不会禁用颜色的改变, 或一点点的淡出。 如果一个元素只移动几个像素(如悬浮上的按钮),我也可以保留这个。

因图伊特对此问题有一个有趣的方法:他们将动画切换为"轻量级"的替代品. 以下是一个例子:

![A side-by-side comparison of two number counters, one with much-busier animation](../../images/09_animations_13_02_a_side_by_side_comparison_of_two_number_counters_one_with_much_busier_animation.gif)

有多少动议是可以接受的? 这是一个很难回答的问题,因为每个人都不同. 从我所做的研究来看, 这样的小节奏 似乎不会让大多数人对前肢问题感到困扰。 但我个人更喜欢在谨慎的一面犯错;我宁愿禁用太多的动画而不是太少.

> 应用程序设置 ?
>
> 一些应用程序,如Duolingo和Discord,都有特定的用户设置来禁用动画.
>
> 虽然这在一个得到广泛支持的"偏好减少运动"的世界中可能感到多余,但保留一个用户设置是有很好的理由的.
>
> 这使得我们能创建三个不同的团体:
>
> 1. 标准体验:全动画.
> 2. 在OS中勾选了"减少运动"的民谣:最有问题的动画被移除,或者切换到更轻的替代品.
> 3. 在应用程序内设置中禁用动画的民众:完全没有动画.
>
> 这是一项重大的维修费,对于大多数应用来说可能不值得。 但如果你想建立一种世界级的用户体验, 这是一种小细节,可以做很多事情。
