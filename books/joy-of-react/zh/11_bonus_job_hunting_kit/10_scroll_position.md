# 滚动位置

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.02-scroll-position

网络上比较常见的游戏元素之一是让事物根据滚动位置移动.

例如, [Remix homepage](https://remix.run/) 有一个 *bunch* 基于趣味卷轴的效果。 注意页面如何根据滚动位置变化 :

为了构建这样的效果,我们需要知道用户当前滚动位置是什么. 这是建立所有这些效应的核心数据。

在这项挑战中,你将构建一个跟踪当前卷轴位置的方法 React。我们不会在这里建立任何基于卷轴的动画,这个挑战完全涉及低级任务,即创建一个可重复使用的抽象.

## 困难

这一困难与单元3中的一些练习相似。

## 规则

- 这个游乐场是伴随着
  
  摇篮
  
  安装,以备使用。 否则,不准使用任何第三方图书馆.
- 随便你挑什么

## 游戏场

> 提示
>
> 基本上,这个挑战有点像 [“useMousePosition” exercise](https://courses.joshwcomeau.com/joy-of-react/03-hooks/06.01-custom-hook-exercises) 从模块3调出。
>
> 你可以采取同样的做法,除了听 `mousemove` 事情,我们正在听 `scroll` 事件。

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> ```jsx
> import React from 'react';
>
> function App() {
>   const { x: scrollX, y: scrollY } = useScrollPosition();
>
>   return (
>     <>
>       {/*
>         Adding a large width so that we can test
>         X-axis scrolling:
>       */}
>       <h1 style={{ width: '200vw'}}>
>         Scroll position:
>       </h1>
>       {scrollX} - {scrollY}
>     </>
>   );
> }
>
> function useScrollPosition() {
>   const [scrollPosition, setScrollPosition] =
>     React.useState({ x: 0, y: 0 });
>
>   React.useEffect(() => {
>     function handleScroll() {
>       setScrollPosition({
>         y: Math.round(window.scrollY),
>         x: Math.round(window.scrollX),
>       });
>     }
>
>     window.addEventListener('scroll', handleScroll);
>
>     return () => {
>       window.removeEventListener('scroll', handleScroll);
>     };
>   }, []);
>
>   return scrollPosition;
> }
>
> export default App;
> ```
