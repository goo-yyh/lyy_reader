# 填充模式

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/04-fill-modes

键框动画中最令人困惑的可能是 *fill modes*他们是我们走向信任道路上的最大障碍

首先,让我们从一个问题开始。

我们希望我们的元素消失。 动画本身效果很好,但当它结束时,元素便重新流行到存在:

如果我们用图表来显示元素的不透明性, 它看起来会是这样的:

![graph showing how the opacity goes from 1 to 0 over the first second, and then jumps to 1, its default value, forever](../../images/09_animations_05_01_graph_showing_how_the_opacity_goes_from_1_to_0_over_the_first_second_and_then_jumps_to_1_its_default_value_forever.svg)

为什么元素会跳回完全可见度? 那么,声明在 `from` 和 `to` 仅应用块 *while the animation is running*.

在这之前的1000ms之后,动画将自己打包起来并撞上路. 《公约》中的声明 `to` 块状散去,让我们的元素随心所欲 CSS 声明已在别处界定。 既然我们还没准备好 `opacity` 对于此元素,它会在其它任何地方恢复到默认值(`1`).

解决的方法之一是增加一个 `opacity` 声明 `.box` 直接选择器 :

在动画运行期间, `@keyframes` 声明推翻 `.box` 选择器。 不过,一旦动画结束, 宣布踢入 并隐藏盒子。

> 具体?
>
> 你可能会在想: 如何"具体" 声明在一个 `@keyframes` 声明? 他们会 *always* 动画运行时否决其他选择者吗 ?
>
> 但是键框动画呢? 它们的特性是什么?
>
> 事实证明,特异性并不是思考这个问题的正确方法;相反,我们需要考虑 **cascade origins.**
>

>
> “产地”是选择者的来源。 例如,浏览器带有一堆内置样式——这就是锚标记是蓝色和默认下划线的原因. 这些风格是 *User-Agent Origin*.
>
> **The specificity rules only apply when comparing selectors in the same origin.** 我们通常写的样式是“作者起源”的一部分,而作者起源的样式胜过用户-代理人起源所写的样式。
>
> 其原因如下: 键框动画是他们自己的特殊起源,其风格后来应用.
>
> 从战斗电子游戏的角度来思考. 在第一回合中,所有默认浏览器样式都应用,遵循标准的特殊性规则. 在第二回合,我们提供的选手 战斗出来。 在第三轮, `@keyframes` 声明适用。 选择者在第二回合是否适用并不重要; `@keyframes` 声明将覆盖它。
>
> [According to the specification](https://www.w3.org/TR/css-cascade-3/#cascade-sort),实际上有8发子弹,而不是3发。 有趣的是,声明 `!important` 被认为是不同来源的一部分! 至少,理论上是这样。
>
> 这就是为什么我们的关键框架动画无论具体程度如何都会适用。

所以,我们可以更新我们的 CSS 使元素的属性与 `to` 但这是最好的办法吗?

## 向前填充数

与其依赖默认声明,不如考虑另一种方法,使用 `animation-fill-mode`:

`animation-fill-mode` 让我们坚持动画的最终价值, *forwards in time*.

![graph showing how the opacity goes from 1 to 0 over the first second, and then stays at 0, forward in time](../../images/09_animations_05_02_graph_showing_how_the_opacity_goes_from_1_to_0_over_the_first_second_and_then_stays_at_0_forward_in_time.svg)

"forwards"是一个非常令人困惑的名字,但希望从图表上看到它会使它更加清晰.

想象一下如果我们记录了 用户花在我们页面的前10秒。 我们现在可以通过这段录音及时清理前后。

当我们擦过第一秒, 盒子慢慢消失。 在接下来的9秒里,盒子仍然隐形,因为 `animation-fill-mode: forwards` 有效复制来自 `to` 挡住,在及时清理时坚持下去

## 向后填充

默认情况下,动画会立即运行,一旦 `animation` 属性设置。

喜欢 `transition`不过,如果我们想让动画稍晚一点开始,我们可以指定一个延迟.

不幸的是,我们遇到了一个类似的问题:

```html
<style>
  @keyframes slide-in {
    from {
      transform: translateX(-100%);
      opacity: 0.25;
    }
    to {
      transform: translateX(0%);
      opacity: 1;
    }
  }

  .box {
    animation: slide-in 1000ms;
    animation-delay: 500ms;
  }
</style>

<div class="box">Hello World</div>
```

在前半秒,该要素完全可见:

![graph showing how the opacity starts at 1, before jumping down to 0 when the animation starts](../../images/09_animations_05_03_graph_showing_how_the_opacity_starts_at_1_before_jumping_down_to_0_when_the_animation_starts.svg)

这个问题是同一罪犯造成的。 头500米,不 CSS 从动画开始应用。

`animation-fill-mode` 还有一个价值, `backwards`,它允许我们应用动画的初始状态 **backwards in time.**

![The same graph as above, but fixed so that opacity is 0 until the animation starts](../../images/09_animations_05_04_the_same_graph_as_above_but_fixed_so_that_opacity_is_0_until_the_animation_starts.svg)

基本上,我们在这里所说的是 复制所有的声明在... `from` 在动画开始前,将其设置为ASAP。

```html
<style>
  @keyframes slide-in {
    from {
      transform: translateX(-100%);
      opacity: 0.25;
    }
    to {
      transform: translateX(0%);
      opacity: 1;
    }
  }

  .box {
    animation: slide-in 1000ms;
    animation-delay: 500ms;
  }
</style>

<div class="box">Hello World</div>
```

如果我们想坚持动画前进 *and* 倒着? 我们可以用第三个值, `both`在两个方向上坚持:

![The same graph as above, but fixed so that opacity is 0 until the animation starts](../../images/09_animations_05_05_the_same_graph_as_above_but_fixed_so_that_opacity_is_0_until_the_animation_starts.svg)

总的来说,我希望在拖延期间适用我的关键框架中的初步价值。 我想在动画结束后 继续应用最终值 我申请 `animation-fill-mode: both` 是因为我动画的习惯 我希望这是默认值。

就像我们讨论的所有动画属性一样,它可以扔到 `animation` 缩写 :

```css
.box {
  animation: slide-in 1000ms ease-out both;
  animation-delay: 500ms;
}
```
