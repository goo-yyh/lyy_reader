# CSS 过渡

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions

我们工具箱中最根本的工具是动画 `transition` CSS 属性。

`transition` 允许我们平滑我们应用程序中发生的变化。 它不是将一个元素从一个地点传送到另一个地点,而是在两者之间滑翔。

为了让我们使用 `transition`我们需要一些 CSS 这改变了。 以下是一个按钮移动的例子 **without any animation**:

在悬浮时,我们进行一个转换,使元素向上移动10像素. 当光标穿过我们的按钮时, 它会被重新漆成新的位置。

我们可以指示浏览器 *interpolate* 从一个州到另一个州 `transition`:

我们会发现, `transition` 属性高度可配置,但只需要两个值:

1. 我们希望激活的财产名称
2. 动画的持续时间

如果计划制作多个属性的动画,可以通过逗号分隔列表:

```css
.btn {
  transition: transform 250ms, opacity 400ms;
}

.btn:hover {
  transform: scale(1.2);
  opacity: 0;
}
```

> 选择所有属性
>
> `transition-property` 具有特殊值 : `all`时 `all` 指定,任何 CSS 属性,将转换。
>
> 使用这个值可能很诱人,因为它可以省下很多打字,如果我们是动画的多个属性,但是. **I recommend not using it.**
>
> 将来某个时候,你(或你的团队)会改变这一点 CSS。您可以添加一个新的声明: *don't* 想要过渡。 最好是具体化,避免任何意想不到的动画.
>
> 动画如盐:太多破坏菜肴.

## 时间安排职能

当我们在网络上谈论“运动”时,我们真的在谈论 *simulated* 移动。 像素本身没有移动过显示器!

我们真正要做的更像是一本翻页本。 每个框架在略微不同的位置绘制元素. 如果我们这样做足够快, 它看起来像流体运动, 但这是一个光学幻觉。

举个例子 点击“ 播放” 按钮将圆圈从左到右进行动画 :

时间线

(你第一次运行这款动画,可能有点简陋,但随后的剧本应该更平滑!)

要理解这种可视化:每个已淡出的圆圈都是"鬼",就像老派赛车游戏一样. 它显示了一个之前画过的单一框架. 通常情况下,你的显示器只显示每个框架的一小部分秒,但我加入了这些"鬼魂"来帮助我们理解当我们激活一个元素时实际发生的事情.

在这部动画中,我们用的是 **linear timing function**。这意味着元素以恒定的速度移动;我们的圆圈以每帧相同的数量移动。

进展

时间

有几种时间功能可供我们使用 CSS我们可以指定我们要用哪一个 `transition-timing-function` 属性 :

```css
.btn {
  transition: transform 250ms;
  transition-timing-function: linear;
}
```

或者,我们可以直接传递给 `transition` 短手属性 :

```css
.btn {
  transition: transform 250ms linear;
}
```

`linear` 毕竟,在现实世界中几乎没有人这样做*。 好动画模仿自然世界,所以我们该选些更有机的东西!

让我们通过我们的选择。

### 轻松退出

`ease-out` 像野牛一样冲进来 但能量耗尽了 到最后,它像一只困困的乌龟一样随波逐流。

时间线

尝试用时间来擦擦;注意运动在最初的几帧中有多剧烈,在接近尾声时变得多微妙.

如果我们绘制出元素随时间推移的图, 它会看起来像这样:

进展

时间

**When would you use `ease-out`?** 在从外屏进入某物时最常用(如一种模式出现). 它产生的效果是,有些东西从远处进来,在使用者面前安顿下来。

### 简易

`ease-in` 则相反 `ease-out`。它开始缓慢并加速:

时间线

图表上是这样的:

进展

时间

请注意: `ease-in` 对以屏幕外的元素或隐形元素结尾的动画来说,几乎完全有用;否则,突然的停站可能会是罐头。

结合是值得的 `ease-in` 和 `ease-out` 当有东西进出景点时,就像一种模式。

### 简易出局

接下来 `ease-in-out`。这是前两个计时函数的组合:

时间线

此计时函数为 *symmetrical*。它的加速度和减速量相等。

进展

时间

我发现这个曲线对于一个循环中发生的任何事物(比如一个元素在进出中消失,一遍又一遍)最有用.

这比以前有了很大的进步 `linear`但是在你拍拍它之前 让我们再看一个选项

### 轻松

`ease` 与“E”非常类似 `ease-in-out`,有一个关键区别: 它不是对称的。 它是一个短暂的升级,和 *lots* 减速 :

时间线

**`ease` is the default value** - 如果你不指定一个计时功能, `ease` 被使用。 这通常是一件好事: `ease` 在多数情况下,这是一个伟大的选择。 除非你特别去 另一种效果, `ease` 说得有道理

进展

时间

> 时间不变
>
> 关于所有这些演示的重要说明: *time is constant*。时间函数描述一个值如何在固定时间间隔内从0到1得到, **not** 动画应该有多快完成. 一些计时函数可能感觉快或慢,但是在这些例子中,它们都需要精确的1秒才能完成.

### 自定义曲线

如果提供的内置选项不适合您的需要, 您可以使用立方贝塞尔计时函数定义自己的自定义宽松曲线 !

```css
.btn {
  transition:
    transform 250ms cubic-bezier(0.1, 0.2, 0.3, 0.4);
}
```

目前为止我们所看到的所有值 都只是预设的 `cubic-bezier` 函数。 那个 `linear` 值也可以作为 `cubic-bezier(0, 0, 1, 1)`.

提出定制曲线可能很困难,但这是极有价值的. 我分享我选择的工具, 以及如何使用它, 在宝藏之旅:

- 立方位贝

你也可以从中选择 [extended set of timing functions](https://easings.net/)。尽管要小心:一些更荒诞的选择是行不通的。 CSS.

![A screenshot of many different types of timing function curves](../../images/09_animations_03_01_a_screenshot_of_many_different_types_of_timing_function_curves.png)

> 是时候让我坦白了
>
> 我要坦白一下:上面显示的时间功能不同的示威被夸大了。
>
> 事实上,计时功能像 `ease-in` 比描写得更细腻 但我想强调一下 使事情更容易理解 那个 `cubic-bezier` 计时功能使这成为可能!
>

>
> 举个例子,这里 `ease-out` 真的看起来像:
>
> 时间线
>
> 进展
>
> 时间
>
> 如果你想使用我定制的果汁替代物,可以使用以下声明: 使用果汁,可以使用果汁.
>
> ```css
> .btn {
>   /* ease-out */
>   transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
>
>   /* ease-in */
>   transition-timing-function: cubic-bezier(0.75, 0, 1, 1);
>
>   /* ease-in-out */
>   transition-timing-function: cubic-bezier(0.645, 0.045, 0.355, 1);
>
>   /* ease */
>   transition-timing-function: cubic-bezier(0.44, 0.21, 0, 1);
> }
> ```

## 延迟

你曾经尝试过对一个嵌入式导航菜单进行鼠标,只在你到达之前将其关闭?

![A mouse moves to access a dropdown, but the dropdown closes before it gets there, since the mouse left the surface area of the dropdown](../../images/09_animations_03_02_a_mouse_moves_to_access_a_dropdown_but_the_dropdown_closes_before_it_gets_there_since_the_mouse_left_the_surface_area_of_the_dropdown.gif)

图片来源: [Ben Kamens](https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown)

作为一名 JS 开发者, 您也许可以弄清楚为什么会这样: 滴滴只会在徘徊时保持开放 ! 当我们将鼠标对角移动到选择一个孩子时,我们的光标会滑出界限,菜单会关闭。

这个问题可以相当优雅的方式解决,而不需要达到 JS。我们可以使用 `transition-delay`!

```css
.dropdown {
  opacity: 0;
  transition: opacity 400ms;
  transition-delay: 300ms;
}

.dropdown-wrapper:hover .dropdown {
  opacity: 1;
  transition: opacity 100ms;
  transition-delay: 0ms;
}
```

`transition-delay` 允许我们保持一个短暂的间隔。 在这种情况下,当用户将鼠标移动到外面时 `.dropdown-wrapper`3百米没有发生什么 如果它们的鼠标在300ms窗口内重新进入元素,则过渡永远不会发生.

过了三百米后 `transition` 通常情况下 下降会消失超过400米

> 为什么没有简写?
>
> 目前为止,我们一直在使用 `transition` 将我们所有与过渡有关的价值观组合在一起。 `transition-delay` 也可以使用简称:
>
> ```css
> .dropdown {
>   opacity: 0;
>   transition: opacity 250ms 300ms;
> }
> ```
>
> 就我个人而言,我宁愿不使用简写 `transition-delay`.
>

>
> 因为持续时间和延迟时间都采用相同的值类型(时间),所以很容易混淆它们,混淆哪个是哪个.
>
> 规格明确,多位数字通过时,第一个是持续时间,第二个是延迟时间. 但很难记起来!
>
> 不过,这两种办法最终都是有效的。 老实说,我有时还是会用懒惰的短手

## 毁灭闪烁器

> 视频跳过 。

这段视频描述了一个"doom flicker",一个常见的动画bug,一个元素以无意的,不愉快的方式快速跳上和跳下:

![A button flickers unpleasantly up and down when the cursor sits near the bottom](../../images/09_animations_03_03_a_button_flickers_unpleasantly_up_and_down_when_the_cursor_sits_near_the_bottom.gif)

这是"前"代码:

这是"后"的解码:

为了解决这个问题,我们 **separate the trigger from the effect.** 我们听在父母身上徘徊 `<button>`,但将转换应用到儿童元素。 这保证了悬浮目标不会从光标下移动.

这样做是因为 **hover states bubble up**碞钩 `mouseEnter` 活动 JavaScript当我们徘徊在 `.btn-contents`我们还在盘旋着它的祖先`.btn`, `body`页:1
