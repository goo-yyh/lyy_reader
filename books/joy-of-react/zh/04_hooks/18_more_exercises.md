# 更多练习

## 间隔计数器

组件挂载后启动计时，每秒把计数增加 1。初始实现把 `count + 1` 写在只建立一次的 interval 回调中，因此回调一直读取首次渲染的 `count = 0`，界面到达 1 后不再增加。

请修复陈旧闭包，同时保证定时器在组件卸载时清理。

**验收条件：**

- 计数能够持续超过 1。
- 没有 Hook lint 警告，也不使用禁用 ESLint 的注释。
- 组件卸载后不再留下 interval 或 timeout。

## 解法

> 方案一：interval 配合 updater
>
> 订阅只建立一次，回调通过 updater 根据待定状态递增：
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
> `setCount` 身份稳定，不需要加入依赖。updater 收到队列中的待定值，因此 interval 回调不必捕获 `count`。

> 方案二：依赖变化后安排下一次 timeout
>
> 每次 `count` 变化都清理旧 timeout，再为当前快照安排下一次更新：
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
>
> 这里 `count` 是真实依赖。timeout 触发后产生新状态，新提交先清理旧 timeout，再安排下一次。

两种方案都能练习本章概念，第一种通常更适合固定周期递增。Strict Mode 的额外设置检查也不会产生重复计时器，因为每次设置都有对称清理。

浏览器定时器只保证“至少等待指定时间”，后台标签页节流和主线程阻塞都会造成延迟。因此，这个练习近似统计回调次数，并不是精密的真实经过时间。需要准确时长时，应保存起始时间，并根据当前时间与起始时间的差值计算显示内容。
