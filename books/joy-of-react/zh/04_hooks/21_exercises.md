# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/06.01-custom-hook-exercises

## 使用 MousePotions 软件

在之前的另一项练习中,我们跟踪了用户的鼠标位置,以显示在一个 `MouseCoords` 组件。

让我们把这个逻辑拉进 一个通用的,可重复使用的钩子,叫做 `useMousePosition`.

**Solution:**

> 视频跳过 。

(如果你好奇"磁线"的效果如何 从我的博客, 我做了一个走过 一些基本的概念 [Frontend Horse Holiday Snowtacular](https://youtu.be/_tbgg8-q5pY?t=12026) 2021. 它使用这个精确的定制钩!)

> 解决方案代码
>

>
> ```jsx
> // App.js
> import React from 'react';
>
> import useMousePosition from './hooks/use-mouse-position.js';
>
> function App() {
>   const mousePosition = useMousePosition();
>
>   return (
>     <div className="wrapper">
>       <p>
>         {mousePosition.x} / {mousePosition.y}
>       </p>
>     </div>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // hooks/use-mouse-position.js
> import React from 'react';
>
> function useMousePosition() {
>   const [mousePosition, setMousePosition] = React.useState({
>     x: 0,
>     y: 0,
>   });
>
>   React.useEffect(() => {
>     function handleMouseMove(event) {
>       setMousePosition({
>         x: event.clientX,
>         y: event.clientY,
>       });
>     }
>
>     window.addEventListener('mousemove', handleMouseMove);
>
>     return () => {
>       window.removeEventListener('mousemove', handleMouseMove);
>     };
>   }, []);
>
>   return mousePosition;
> }
>
> export default useMousePosition;
> ```
