# 练习

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.04-exercises

## 滴入文本

使用剪辑路径和键框动画,重现以下效果:

对于奖金点数,用变换来突出效果!

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> @keyframes unfurl {
>   from {
>     transform: translateY(-10px);
>     clip-path: polygon(
>       0% 0%,
>       100% 0%,
>       100% 0%,
>       0% 0%
>     );
>   }
>   to {
>     transform: translateY(0px);
>     clip-path: polygon(
>       0% 0%,
>       100% 0%,
>       100% 100%,
>       0% 100%
>     );
>   }
> }
>
> .highlighted {
>   background: hsl(50deg 100% 70%);
>   padding: 12px 24px;
>   font-size: 1.25rem;
>   font-weight: bold;
>   width: -moz-fit-content;
>   width: fit-content;
>   border-radius: 4px;
>   animation: unfurl 1000ms;
> }
> ```

## 上升的导航链接

在这项工作中,我们的目标是重新创造这种效果:

正如我们在上一个模块的车间中所看到的那样,为了达到这个效果,我们需要编辑标记. 确保也考虑无障碍问题。

对于粉红色,你可以使用 `hsl(333deg 100% 50%)` (或你喜欢的任何颜色!).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> function NavLink({ href, children }) {
>   return (
>     <NavLinkAnchor href={href}>
>       {children}
>       <Revealed aria-hidden={true}>
>         {children}
>       </Revealed>
>     </NavLinkAnchor>
>   );
> }
>
> const NavLinkAnchor = styled.a`
>   display: block;
>   position: relative;
>   text-decoration: none;
>   color: inherit;
>   font-weight: 500;
>   font-size: 1.25rem;
> `;
>
> const Revealed = styled.span`
>   color: hsl(333deg 100% 50%);
>   position: absolute;
>   top: 0;
>   left: 0;
>   filter: drop-shadow(0px 0px 4px white);
>   clip-path: polygon(
>     0% 100%,
>     100% 100%,
>     100% 100%,
>     0% 100%
>   );
>   transition: clip-path 1000ms;
>
>   ${NavLinkAnchor}:hover & {
>     clip-path: polygon(
>       0% 0%,
>       100% 0%,
>       100% 100%,
>       0% 100%
>     );
>     transition: clip-path 300ms;
>   }
> `;
> ```
>
> **Note:** 你也许觉得最好用假元素 `::after` 包含重复文本,但这可以引入无障碍问题。 有些阅读者会读出里面的内容 `::before` / `::after` ([Source](https://accessibleweb.com/question-answer/how-is-css-pseudo-content-treated-by-screen-readers/)).
>
> 最好用次要元素来使用 `aria-hidden` 以确保屏幕阅读器不会同时发出声音。
