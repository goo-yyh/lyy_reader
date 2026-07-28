# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/07.02-use-reducer-exercises

## 艺术存储, 重用

让我们去练习吧! 我们会更新我们看到的“艺术商店”的例子 [earlier in this module](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/04.01-lifting-content-up-exercises) 用于 `useReducer`.

**Acceptance Criteria:**

- 那个
  
  推车项目
  
  状态应使用
  
  减少使用量
  
  钩子.
- 您应该使用常规切换/ 大小写结构
  
  上一课
  
  在你的减员。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import Shop from './Shop';
> import Header from './Header';
> import CartButton from './CartButton';
>
> function reducer(cartItems, action) {
>   switch (action.type) {
>     case 'add-to-cart': {
>       return [...cartItems, action.item];
>     }
>   }
> }
>
> function App() {
>   const [cartItems, dispatch] = React.useReducer(reducer, []);
>
>   function addToCart(item) {
>     dispatch({
>       type: 'add-to-cart',
>       item,
>     });
>   }
>
>   return (
>     <>
>       <Header actions={<CartButton numOfItems={cartItems.length} />} />
>
>       <Shop paintings={DATA} addToCart={addToCart} />
>     </>
>   );
> }
>
> const DATA = [
>   {
>     id: 'summer-jubilee',
>     title: 'Summer Jubilee',
>     caption: 'Oil on canvas, 80" × 64"',
>     src: '/img/painting-01.jpg',
>     price: 12000,
>   },
>   {
>     id: 'spectacular-end',
>     title: 'A Spectacular End',
>     caption: 'Oil on canvas, 40" × 32"',
>     src: '/img/painting-02.jpg',
>     price: 4000,
>   },
>   {
>     id: 'crossing-the-chasm',
>     title: 'Crossing The Chasm',
>     caption: 'Oil on canvas, 32" × 24"',
>     src: '/img/painting-03.jpg',
>     price: 3600,
>   },
>   {
>     id: 'underneath',
>     title: 'Underneath',
>     caption: 'Oil on canvas, 40" × 32"',
>     src: '/img/painting-04.jpg',
>     price: 3000,
>   },
>   {
>     id: 'it-is-what-it-is',
>     title: 'It Is What It Is',
>     caption: 'Oil on canvas, 40" × 32"',
>     src: '/img/painting-05.jpg',
>     price: 6000,
>   },
> ];
>
> export default App;
> ```
