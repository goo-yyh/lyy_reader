# 内置阴影

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.03-inset-shadows

还有一个绝妙的把戏 `box-shadow`我们可以用它来创造内在的阴影!

隐蔽的阴影让我们产生一种幻觉 一种元素是 *lower* 而不是周围的环境。 这可能是非常有用的工具!

我最喜欢的阴暗诡计之一 就是在儿童元素周围 造出一条"沼泽"

除了阴影外 `.wrapper`,我们也给 `.box` 孩子们 除此二阴不陷外,两阴亦同. 这完成了幻觉。

> 为什么“过度流动:隐藏”?
>
> 在上面的代码样本中,我们添加 `overflow: hidden` 给父母的 `.wrapper`为什么?
>

>
> 如果我们的阴影有很大的模糊半径,孩子的阴影可能会从父母的内容盒中溢出. 这破坏了幻觉, 因为如果真的有 护城河围绕它。
>
> 如果我们增加模糊的半径,把阴影染成红色,就可以清楚地看到这种效果:
>
> 可见溢出
>
> ![The moat example with a larger shadow and no overflow management](../../images/10_little_big_details_12_01_the_moat_example_with_a_larger_shadow_and_no_overflow_management.png)
>
> 隐藏溢出
>
> ![The moat example with overflow hidden](../../images/10_little_big_details_12_02_the_moat_example_with_overflow_hidden.png)
