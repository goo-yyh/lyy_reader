# 流体计算器

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/16-fluid-calculator

所以,我们已经看到如何 `vw` 单位让我们用视图宽度来缩放字体大小... 但如果我们想要更改 *rate of change*?

告诉你我的意思,尝试调整 游乐场下面。 两个标题都使用流体打字法,但变化速度非常不同:

诀窍是我们能 *play with the ratio* 在视图和相对单位之间。

我在这段视频里解释了这个技术:

> 视频跳过 。

这是录像上的工具:

最小尺寸

2

对

最大大小

3

对

流体字体大小

2

维

相对混合

1

对

根字体大小吗 ?

16

ưμ㼯A

显示为 ?

ưμ㼯A

对

```css
.wrapper {
  font-size: clamp(
    2rem,
    2vw + 1rem,
    3rem
  );
}
```

> 关于无障碍的更正
>
> 在以上视频中,我警告永远不要在-1和1之间选择“Relative mixin”值,但事实证明没有必要。 *as long as you specify a reasonable minimum value*.
>
> 审议本宣言:
>
> ```css
> .problematic {
>   font-size: calc(10vw - 2rem);
> }
> ```
>
> 默认情况下,每个 `rem` 等于 16px,所以如果我们在一个宽为 1000px 的视图上进行数学,字体大小将是 68px(`100px - 16px * 2`).
>
> 但假设用户的视野不佳,所以他们在浏览器设置中调出默认字体大小. 现在,每个 `rem` 等于48px而不是16px。 因为我们是 *subtracting* 联合国 `rem` 值,计算是现在 `100px - 48px * 2`,这意味着我们的文本将是一个显微镜 `4px` 高个子! 矛盾的是,减去还原表示文本得到 *smaller* 当用户突起其默认字体大小时。\\\\ x
>
> 与 `clamp`然而,我们可以指定最小字体大小。 如果我们在 `rem`用户仍能随心所欲地推广。 只要确保指定的最小值至少是 `1rem`,或用于段落的任何价值。 这样,无论用户的字体大小,此文本将始终至少与正文文本一样大.
