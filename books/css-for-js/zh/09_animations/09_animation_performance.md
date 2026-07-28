# 动画性能

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/08-animation-performance

作为 JS 开发者们,我们把注意力集中在表现上。 这是很好的! 表现很重要。

在我们的动画方面,这也是非常重要的。 滑稽的动画可能会破坏原本良好的用户体验.

宽容也是 *really tight*. 为了让我们的大脑能够看到运动是流畅的和令人信服的,它需要以每秒60帧的速度运行:这样我们只有~16毫秒的时间来更新每个帧!

如果我们的动画在计算上过于昂贵, 它会显得简陋和粗糙。 装置无法跟上,帧率下降.

通过调整"Frames per second"控制器来体验:

时间线

FPS 系统

实际上,业绩不佳往往表现为: *variable* 帧率,所以这不是一个完美的模拟。

动画表演是一个令人惊讶的深度和有趣的领域,远远超出了本课程的范围. 但是,让我们覆盖 绝对关键,需要知道。

## 像素管道

如果我们想更新屏幕上像素的颜色, 会有一系列可能的步骤:

1. 重新计算样式
  
  - 首先,我们需要找出 CSS 声明适用于哪些要素。
2. 版式
  
  接下来,我们需要找出每个元素在页面上的位置。
3. 绘画
  
  - 一旦我们知道一切在哪里, 我们可以开始画它们。 这是找出每个像素的颜色(“rasterization”)并填充的过程。
4. 组合
  
  最后,我们可以改变以前涂抹过的元素。

> 到底什么是“组合”?
>
> 我们像素管道的第4步是最令人困惑的. 这是什么? 和画有什么不同?
>
> 编译让浏览器重新使用之前帧中完成的工作.
>
> 它的发明是为了帮助卷轴性能. 在网络早期,整个页面必须重新油漆 *on every frame* 当用户滚动时。 这是缓慢和悲惨的,所以在浏览器上工作的聪明人找到了一种跳过油漆过程的方法,而是在用户滚动时将页面的内容向上或向下滑动.
>
> 作曲是闪电快的,因为它不需要做许多计算. 全部是转换它已经计算出来的东西(滑动,旋转等).

不同 CSS 属性会在像素管道中触发不同的步骤。 如果我们激活一个元素 `height`我们需要重新计算布局, 因为一个东西缩小 可能意味着它的兄弟姐妹们会坐起来填补空间。

出于这个原因,最好尽量避免任何影响布局的属性的动画: `width`, `height`, `padding`, `margin`.

属性 `background-color` 永远不会影响布局,因为没有任何颜色可以改变元素在页面上的位置. 因此它会比动画一个确实影响布局的属性更快.

那个 `transform` 但是,财产是特殊的:它可以激活财产。 *without even triggering a paint step!* 和卷轴一样,它可以重复以前步骤上完成的工作.

只有两种特性可以单独与混音动画结合: `transform` 和 `opacity`在克罗姆, `filter` 也可以是复合的,他们是 [working on supporting more properties](https://developer.chrome.com/blog/hardware-accelerated-animations/)喜欢 `clip-path` 和 `background-color`.

这是否意味着你只能动静 `transform` 和 `opacity`就个人而言,我认为我们可以 稍微灵活一点。 并不是所有的重新油漆/布局-重新计算都是平等的! 例如,调整绝对位置元素的高度往往会更快,因为它不可能导致兄弟姐妹的转移.

你可以做的最好的事情是测试你的动画 在非常低端的设备, 像低端智能手机讨论 [in Module 5](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/03-mobile-testing)如果你对低端装置上的性能满意,就把它运送!

## 硬件加速

视您的浏览器和操作系统而定, 您偶尔会注意到某些动画的奇特闪烁:

![A mouse hovers over our 'hello world' button, and it shifts slightly](../../images/09_animations_09_01_a_mouse_hovers_over_our_hello_world_button_and_it_shifts_slightly.gif)

**Pay close attention to the letters.** 注意在过渡开始和结束的时候,它们看起来如何略微闪烁,仿佛万事俱备?

这之所以发生,是因为计算机的CPU和GPU之间交接. 让我解释一下

当我们激活一个使用 `transform` 和 `opacity`,浏览器有时会尝试优化此动画. 它不把每个帧上的像素光栅化,而是将所有东西都作为纹理转移到GPU. GPU非常擅长进行这种以纹理为基础的转换,因此,我们得到了一个非常浮夸,非常出色的动画. 这被称为“硬件加速”。

问题是 GPU 和 CPU 制造一些东西 *slightly* 不一样 当CPU把它交给GPU时,反之亦然,你会得到一些稍有变化的东西。

我们可以解决这个问题,增加以下内容: CSS 属性 :

```css
.btn {
  will-change: transform;
}
```

`will-change` 是允许我们向浏览器暗示 我们要激活所选元素的属性, 它应该对这个案例进行优化。

在实践中,这意味着浏览器会让 GPU 处理此元素 *all the time*. CPU和GPU之间不再交接,不再透露“窃听”的情况。

`will-change` 让我们有意考虑哪些要素应加速硬件。 浏览器有他们自己的 不可理喻的逻辑 围绕这些东西, 我宁愿不让它 偶然。

> 替代属性
>
> 硬件加速已经持续了很长的时间,比 `will-change` 财产,事实上!
>
> 很久以来,它是通过使用3D变换实现的,比如 `transform: translateZ(0px)`。即使有 0px 值,浏览器仍然将其交给GPU,因为移动到3D空间绝对是GPU的强度. 还有 `backface-visibility: hidden`.
>
> 何时 `will-change` 出来时,它旨在给开发者一个适当的,充满寓意的方式,向浏览器暗示一个元素应该优化. 浏览器可以自由决定如何执行此属性,
>
> 令人高兴的是,似乎所有这些问题都已经得到解决。 我做了一些测试, 发现大部分时间, 我得到了最好的结果 通过现代浏览器 `will-change`这么说吧,我偶尔会遇到这样的情况 `transform: translateZ(0px)` 所以如果你遇到表演问题或任何怪异的视觉文物,

硬件加速还有一个好处:我们可以利用 *sub-pixel rendering*.

看看这个盒子 当你盘旋/聚焦时,它们会向下移动。 其中一种是硬件加速,另一种是没有.

```html
<style>
  .accelerated.box {
    transition: transform 750ms;
    will-change: transform;
    background: slateblue;
  }
  .accelerated.box:hover,
  .accelerated.box:focus {
    transform: translateY(10px);
  }
  
  .janky.box {
    transition: margin-top 750ms;
    will-change: margin-top;
    background: deeppink;
  }
  .janky.box:hover,
  .janky.box:focus {
    margin-top: 10px;
  }
</style>

<div class="wrapper">
  <button class="accelerated box"></button>
  <button class="janky box"></button>
</div>
```

它也许有点微妙,取决于你的装置和显示, 但一个盒子的动作比另一个要顺利得多。

属性 `margin-top` 无法子像素-还原,这意味着它们需要绕到最近的像素上,产生阶下,强基效应. `transform`同时,可以平稳地在像素之间转变.

我不清楚这是否合法使用子像素(我们讨论过的R/G/B像素碎片) [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/02-text-rendering)),或使用反异名诡计. 无论哪种方式,无论对视网膜还是非视网膜的显示,效果都一直比较平滑.

> 权衡
>
> 生命中没有什么是自由的,硬件加速也不例外.
>
> 通过将一个元素的渲染委托给GPU,它会消耗更多的视频内存,这种资源可以受到限制,特别是在低端移动设备上.
>
> 这和以前没什么大不了的——我对印度流行的预算智能手机小米Redmi 7A做了一些测试,看起来还挺不错的. 只是不要广泛应用 `will-change` 到不会移动的元素。 是故意的,你在哪里使用它。

如果你有兴趣了解更多动画表演, 我做了一个关于这个话题,在 React 狂欢。 深入探讨这一专题:
