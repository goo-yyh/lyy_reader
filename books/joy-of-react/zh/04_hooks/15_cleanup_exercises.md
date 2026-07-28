# 清理工作

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.07-cleanup-exercises

## 修复以前的练习

现在我们知道如何管理清理了,让我们从之前的练习中改进我们的解决方案!

### 窗口尺寸

更新我们对“温道层面”工作的解决办法,以便清理事件的听众。

**Acceptance Criteria:**

- "调整规模"事件听众应当在清理功能内删除.

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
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

### 土豆酱!

在“Toasty!”练习中,我们用交叉观察员执行动画,但我们从未取消这一进程!

以下是停止截断观察员所需的代码:

```js
observer.disconnect()
```

**Acceptance Criteria:**

- 介面观察员应在效果的清理功能范围内断开。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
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
