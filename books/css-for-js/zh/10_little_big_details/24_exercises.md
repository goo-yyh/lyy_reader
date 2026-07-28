# 练习

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.05-gradient-exercises

## 图像叠加梯度

稍早,我们看到一个缓和梯度如何可以去除图像覆盖上的严酷线条:

![Two dogs floating near the top, with a text overlay: “Dogs from Above”](../../images/10_little_big_details_24_01_two_dogs_floating_near_the_top_with_a_text_overlay_dogs_from_above.png)

让我们从零开始创造这个UI,使用一个宽松的梯度来平缓严酷的过渡.

为了产生缓和梯度,你可以使用Andreas Larson的 [Easing Gradients tool](https://larsenwork.com/easing-gradients/#editor).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> figure {
>   position: relative;
>   margin: 0;
>   width: min-content;
> }
> figure .photo {
>   display: block;
>   width: 300px;
>   height: 200px;
>   object-fit: cover;
> }
> figcaption {
>   position: absolute;
>   bottom: 0;
>   left: 0;
>   right: 0;
>   height: 50%;
>   padding: 16px;
>   color: white;
>   display: flex;
>   align-items: flex-end;
>   text-shadow: 0px 0px 3px hsl(0deg 0% 0% / 0.5);
>   background: linear-gradient(
>     to bottom,
>     hsla(0, 0%, 0%, 0) 0%,
>     hsla(0, 0%, 0%, 0.011) 10.8%,
>     hsla(0, 0%, 0%, 0.041) 20.6%,
>     hsla(0, 0%, 0%, 0.088) 29.5%,
>     hsla(0, 0%, 0%, 0.149) 37.5%,
>     hsla(0, 0%, 0%, 0.22) 44.8%,
>     hsla(0, 0%, 0%, 0.299) 51.5%,
>     hsla(0, 0%, 0%, 0.383) 57.6%,
>     hsla(0, 0%, 0%, 0.467) 63.3%,
>     hsla(0, 0%, 0%, 0.551) 68.7%,
>     hsla(0, 0%, 0%, 0.63) 73.9%,
>     hsla(0, 0%, 0%, 0.701) 78.9%,
>     hsla(0, 0%, 0%, 0.762) 83.9%,
>     hsla(0, 0%, 0%, 0.809) 89.1%,
>     hsla(0, 0%, 0%, 0.839) 94.4%,
>     hsla(0, 0%, 0%, 0.85) 100%
>   )
> }
> ```

## 重叠形状

渐变可以用来创造一些漂亮的细小的图案.

例如,与 `linear-gradient`,我们可以创建这些重叠的三角形:

![Decorative background](../../images/10_little_big_details_24_02_decorative_background.png)

我们可以用 `radial-gradient` 创建重叠的圆:

![Decorative background](../../images/10_little_big_details_24_03_decorative_background.png)

你的任务是重现这两种效果! 每个背景(如: `.linear-slopes`, `.radial-slopes`).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```html
> <style>
>   html {
>     --blue-bg: hsl(230deg 40% 20%);
>     --blue-darker: hsl(230deg 40% 24%);
>     --blue-dark: hsl(230deg 40% 28%);
>   }
>
>   .linear-slopes {
>     background: linear-gradient(
>       calc(180deg - 20deg),
>       transparent 0%,
>       transparent 49.99%,
>       var(--blue-dark) 50%,
>       var(--blue-dark) 100%
>     ),
>     linear-gradient(
>       calc(180deg + 20deg),
>       transparent 0%,
>       transparent 49.99%,
>       var(--blue-darker) 50%,
>       var(--blue-darker) 100%
>     );
>   }
>
>   .radial-slopes {
>     background: radial-gradient(
>       circle at 100% 120%,
>       var(--blue-dark) 0%,
>       var(--blue-dark) 49.99%,
>       transparent 50%,
>       transparent 100%
>     ), radial-gradient(
>       circle at 20% 100%,
>       var(--blue-darker) 0%,
>       var(--blue-darker) 49.99%,
>       transparent 50%,
>       transparent 100%
>     )
>   }
> </style>
>
> <div class="background radial-slopes"></div>
> ```

感谢学生 `spk265` 和 `Erik André` 帮助 [come up with this exercise](https://discord.com/channels/783425607492304947/785629663929958420/835053957423562772)!

## Trophy 显示

如我们所见,锥形梯度可以用来产生发光/聚光效应. 我用这个效果 [course marketing page](https://css-for-js.dev/) 作为装饰性的繁荣, 对于最高层:

![A gold trophy in front of a conic gradient](../../images/10_little_big_details_24_04_a_gold_trophy_in_front_of_a_conic_gradient.png)

你的目标是更新下面的代码游乐场,以创造类似的效果. 这里的模型:

![Solution preview](../../images/10_little_big_details_24_05_solution_preview.png)

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> html {
>   --dark-gold: hsl(34deg 90% 45%);
>   --gold: hsl(44deg 80% 70%);
>   --light-gold: hsl(44deg 100% 85%);
> }
> .wrapper {
>   position: relative;
>   height: 325px;
>   max-width: 550px;
>   display: flex;
>   justify-content: center;
>   margin: auto;
>   background-color: var(--gold);
>   border-radius: 10000px 10000px 1000px 1000px;
>   background-image: conic-gradient(
>     from 90deg at 50% 100%,
>     var(--dark-gold) 50%,
>     var(--gold) 62.5%,
>     var(--light-gold) 75%,
>     var(--gold) 87.5%,
>     var(--dark-gold) 100%
>   )
> }
> .trophy {
>   transform-origin: center bottom;
>   transform: scale(1.4) translateY(16px);
> }
> ```
>
> 我拍了这个解答视频 之前,我知道 [100vmax radius trick](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.02-circular-radius#using-vmax-instead)。我们也可以利用这些值来解决这个问题:
>
> ```css
> .wrapper {
>   border-radius: 100vmax 100vmax 10vmax 10vmax;
> }
> ```
