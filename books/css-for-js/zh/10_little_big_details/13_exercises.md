# 练习

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.04-shadow-exercises

## 带有阴影的工具提示

我们正在建立一个小工具提示,我们想要 *whole thing* 拥有影子,包括它的尖端!

更新下面的代码以匹配此设计 :

![A tooltip with a shadow that covers the entire thing](../../images/10_little_big_details_13_01_a_tooltip_with_a_shadow_that_covers_the_entire_thing.png)

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> .tooltip {
>   filter: drop-shadow(
>     0px 0px 16px hsl(0deg 0% 0% / 0.5)
>   );
> }
> ```

## 垃圾簿

让我们创建一个剪贴簿激励的UI:

![A photo of a girl on a mountain, adorned with a heart sticker and a couple layers of fake paper](../../images/10_little_big_details_13_02_a_photo_of_a_girl_on_a_mountain_adorned_with_a_heart_sticker_and_a_couple_layers.png)

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> .wrapper {
>     width: 90%;
>     max-width: 500px;
>     margin: 0 auto;
>     box-shadow: inset 1px 2px 4px hsl(0deg 0% 0% / 0.3);
>     border-radius: 1px;
>   }
>   .card {
>     position: relative;
>     box-shadow: 1px 2px 4px hsl(0deg 0% 0% / 0.3);
>     border-radius: 1px;
>   }
>   .photo {
>     display: block;
>     width: 100%;
>     border-radius: 1px;
>   }
>   .sticker {
>     --height: 5rem;
>     position: absolute;
>     top: 0;
>     left: 0;
>     height: var(--height);
>     line-height: var(--height);
>     transform: translate(-40%, -40%);
>     filter: drop-shadow(
>       1px 2px 6px hsl(0deg 0% 0% / 0.5)
>     );
>   }
> ```
