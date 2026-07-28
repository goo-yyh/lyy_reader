# 更多练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.09-stale-values-exercises

## 中间计数器

在下面的沙盒中,我们要计算自组件安装以来已经走了多少秒:

不幸的是,我们试图的解决方案似乎有错误:它停止计数到1。

你的任务是修补错误, 以便数字持续递增超过1。

**Acceptance Criteria:**

- UI应该准确显示自挂载以来的秒数 。
- 不应该有任何警告和警告,
  
  eslint 残疾
  
  评论。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> 这个问题有两个有效的解决办法。
>
> **Solution 1: Callback**
>
> ```jsx
> import React from 'react';
>
> function Timer() {
>   const [count, setCount] = React.useState(0);
>
>   React.useEffect(() => {
>     const intervalId = window.setInterval(() => {
>       setCount((currentCount) => currentCount + 1);
>     }, 1000);
>
>     return () => {
>       window.clearInterval(intervalId);
>     };
>   }, []);
>
>   return (
>     <div className="timer">
>       <h1>Seconds since load:</h1>
>       <p>{count}</p>
>     </div>
>   );
> }
>
> export default Timer;
> ```
>
> **Solution 2: Dependency + timeout**
>
> ```jsx
> import React from 'react';
>
> function Timer() {
>   const [count, setCount] = React.useState(0);
>
>   React.useEffect(() => {
>     const timeoutId = window.setTimeout(() => {
>       setCount(count + 1);
>     }, 1000);
>
>     return () => {
>       window.clearTimeout(timeoutId);
>     };
>   }, [count]);
>
>   return (
>     <div className="timer">
>       <h1>Seconds since load:</h1>
>       <p>{count}</p>
>     </div>
>   );
> }
>
> export default Timer;
> ```
