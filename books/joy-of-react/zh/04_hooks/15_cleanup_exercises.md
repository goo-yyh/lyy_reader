# 清理练习

## 修复之前的练习

下面两个练习为前面建立的长期过程补上对称清理。验证时不要只观察功能是否运行，还要反复挂载、卸载组件，确认监听器和观察器不会累积。

### 窗口尺寸

`WindowSize` 订阅全局 `resize` 事件，并把视口宽高写入状态。请确保组件卸载时移除同一个监听器。

**验收条件：**

- Effect 的清理函数中调用 `removeEventListener`。
- 添加和移除时使用相同事件名称与相同 `handleResize` 函数引用。
- 开发环境 Strict Mode 的额外设置检查后，仍只有一份有效监听器。

**解法：**

> ```jsx
> import React from 'react';
>
> function WindowSize() {
>   const [windowDimensions, setWindowDimensions] = React.useState(
>     {
>       width: window.innerWidth,
>       height: window.innerHeight,
>     }
>   );
>
>   React.useEffect(() => {
>     function handleResize() {
>       console.log('resize');
>
>       setWindowDimensions({
>         width: window.innerWidth,
>         height: window.innerHeight,
>       });
>     }
>
>     window.addEventListener('resize', handleResize);
>
>     return () => {
>       window.removeEventListener('resize', handleResize);
>     };
>   }, []);
>
>   return (
>     <div className="wrapper">
>       <p>
>         {windowDimensions.width} / {windowDimensions.height}
>       </p>
>     </div>
>   );
> }
>
> export default WindowSize;
> ```

`handleResize` 在 Effect 内创建，清理函数通过闭包取得完全相同的引用。空依赖数组表示这份订阅不依赖会变化的 props 或 state。

这段示例假设只在浏览器中渲染。支持服务端渲染时，不能在初始渲染中无条件读取 `window`，应提供稳定初值，并在客户端挂载后读取真实尺寸。

### Toasty 动画

`Toasty` 使用 `IntersectionObserver` 观察角色容器是否进入视口。观察器同样是长期外部资源；组件卸载后继续观察没有意义。

停止整个观察器的方法是：

```js
observer.disconnect()
```

**验收条件：**

- 在 Effect 设置阶段创建观察器并开始观察。
- 在清理函数中调用 `observer.disconnect()`。
- 重复挂载组件不会留下旧观察器。

**解法：**

> ```jsx
> import React from 'react';
>
> import styles from './Toasty.module.css';
>
> function Toasty() {
>   const [isShown, setIsShown] = React.useState(false);
>
>   const wrapperRef = React.useRef();
>
>   React.useEffect(() => {
>     const observer = new IntersectionObserver((entries) => {
>       const [entry] = entries;
>
>       setIsShown(entry.isIntersecting);
>     });
>
>     observer.observe(wrapperRef.current);
>
>     return () => {
>       observer.disconnect();
>     };
>   }, []);
>
>   const translateX = isShown ? '0%' : '100%';
>
>   return (
>     <div ref={wrapperRef} className={styles.wrapper}>
>       <div
>         className={styles.character}
>         style={{
>           transform: `translateX(${translateX})`,
>         }}
>       >
>         👻
>       </div>
>     </div>
>   );
> }
>
> export default Toasty;
> ```

Effect 在 DOM 提交后运行，因此正常挂载时 `wrapperRef.current` 已指向容器。`disconnect()` 会停止该观察器管理的全部目标，并与设置阶段形成完整对称。
