# 渐变死亡区域

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.06-gradient-dead-zone

你有没有注意到,有时,梯度 得到一点点"灰色"在中间?

死区

发生这种情况是因为在 CSS 基本上就像你的车的GPS:它将尝试在两种颜色之间走最短,最直接的路线,使用RGB值.

我们可以通过在颜色轮子上画一条线来估计这种效果:

![Color wheel with a line between both colors](../../images/10_little_big_details_25_01_color_wheel_with_a_line_between_both_colors.svg)

如果,相反,我们走的 风景路线? 如果我们绕着彩色轮子弯曲, 我们就会有一个更漂亮的梯度:

![Color wheel with a line between both colors](../../images/10_little_big_details_25_02_color_wheel_with_a_line_between_both_colors.svg)

以下是前后:

通过选取饱和的中点颜色,我们创造了一个更充满活力的梯度!

我们如何得出适当的中点值? 我有一个博客文章, 请检查date=中的日期值 (帮助) [“Make Beautiful Gradients”](https://www.joshwcomeau.com/css/make-beautiful-gradients/).

我还创造了一个方便工具 用来为您生成梯度:

- 渐变生成器

最后,还有一条 [Treasure Trove](https://courses.joshwcomeau.com/css-for-js/treasure-trove/013-gradient-generator) 更深入地挖掘到设计方面(呈现良好的梯度颜色),并分享一些额外的工具。
