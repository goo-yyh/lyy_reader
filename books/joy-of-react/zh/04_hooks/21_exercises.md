# 练习

## useMousePosition

前面的 `MouseCoords` 组件在 Effect 中订阅 `window.mousemove`，并把最新坐标保存在状态中。现在把这项职责提取成可复用的 `useMousePosition`。

**验收条件：**

- UI 组件不再负责注册或移除全局监听器。
- `useMousePosition` 返回包含 `x`、`y` 的当前坐标对象。
- 自定义 Hook 在设置阶段添加监听器，在清理阶段移除同一个监听器。
- Hook 与调用方都遵守顶层调用规则。

## 解法

`App` 只调用 Hook 并渲染返回值：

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

自定义 Hook 拥有状态与订阅：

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

组件不需要知道坐标来自哪个浏览器事件，也不需要管理清理。任何其他组件都可以调用同一 Hook。

每次调用仍会创建独立状态和独立订阅。如果很多组件同时需要鼠标位置，更高效的架构可能是在一个共同所有者中建立单一订阅，再通过 props、context 或外部 store 分发结果；自定义 Hook 复用的是逻辑，不会自动合并资源。
