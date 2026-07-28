# 练习

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/07-exercises

## 弹出帮助圆

更新下面的代码,使帮助圆从底部滑入,经过短暂的延迟:

代码注释中提到了具体要求:

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> @keyframes slide-in {
>   from {
>     transform: translateY(
>       calc(100% + var(--spacing))
>     );
>   }
>   to {
>     transform: translateY(0%);
>   }
> }
> .help-circle {
>   --spacing: 32px;
>   position: fixed;
>   bottom: var(--spacing);
>   right: var(--spacing);
>   animation: slide-in 500ms backwards;
>   animation-delay: 1000ms;
> }
> ```

## 编织手

更新下面的“ 剃手” emoji , 使其实际向用户挥手 :

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```html
> <style>
> @keyframes wave {
>   from {
>     transform: rotate(-10deg);
>   }
>   to {
>     transform: rotate(30deg);
>   }
>
> }
>   .wave {
>     display: inline-block;
>     animation: wave 1000ms infinite alternate ease-in-out;
>     transform-origin: 75% 80%;
>   }
> </style>
>
> <p>
>   <span
>     class="wave"
>     role="img"
>     aria-label="Waving hand"
>   >
>     👋
>   </span>
> </p>
> ```
