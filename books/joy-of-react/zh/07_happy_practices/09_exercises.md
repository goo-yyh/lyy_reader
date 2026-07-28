# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/04.01-lifting-content-up-exercises

## 艺术存储

在下面的沙盒里,我们正在为一位艺术家建造一家电子商务商店.

车头有一个可爱的购物车按钮,而该按钮有一个徽章,随着用户开始在他们的推车中添加项目而递增:

这些组成部分的结构分为以下几类:

- 应用
- 页眉
- Cart 按钮

利用我们之前学到的教训 调整事物的结构 `App` 拥有 `CartButton` 组件,不修改 DOM 整个结构

**Acceptance Criteria:**

- 那个
  
  <CartButton>
  
  元素应当为
  
  应用
  
  组成部分,而不是
  
  <Header>
  
  .
- 那个 DOM 结构不应受到影响(推车按钮仍应是
  
  <header>
  
  DOM 节点).
- 奖金 :
  
  用我们学到的
  
  “杠杆”课程
  
  ,更新代码,以便当数字发生变化时,“淡出”动画检索器:

**Solution:**

> 视频跳过 。

**Note:** 在这段视频中,我分享我的解决方案,但我也谈到了这个解决方案是否是 *actually a good idea or not*即使你没有问题地解决了这场演习 我建议检查下半场录像

> 解决方案代码
>

>
> ```jsx
> // App.js
> import React from 'react';
>
> import Shop from './Shop';
> import Header from './Header';
> import CartButton from './CartButton';
>
> function App() {
>   const [cartItems, setCartItems] = React.useState(
>     []
>   );
>
>   function addToCart(item) {
>     setCartItems([...cartItems, item]);
>   }
>
>   return (
>     <>
>       <Header
>         actions={
>           <CartButton
>             numOfItems={cartItems.length}
>           />
>         }
>       />
>
>       <Shop
>         paintings={DATA}
>         addToCart={addToCart}
>       />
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
>
> ```jsx
> // Header.js
> import React from 'react';
>
> function Header({ actions }) {
>   return (
>     <header>
>       <h1>
>         Pintor Famoso
>         <span className="artist-title">
>           Abstract Expressionist
>         </span>
>       </h1>
>       {actions}
>     </header>
>   );
> }
>
> export default Header;
> ```
>
> ```jsx
> // CartButton.js
> import React from 'react';
> import { ShoppingCart } from 'react-feather';
>
> function CartButton({ numOfItems }) {
>   return (
>     <a href="/" className="cart-button">
>       <ShoppingCart />
>       {numOfItems > 0 && (
>         <span
>           key={numOfItems}
>           className="cart-number"
>         >
>           {numOfItems}
>         </span>
>       )}
>     </a>
>   );
> }
>
> export default CartButton;
> ```

## 更多信息

这种“提高内容”的概念在网上得到广泛报道,主要是作为可能改进业绩的一种方式。 如果你想更深入一些,我建议提供以下资源:

- “在你的背景之前”
  
  从遗产 React 文档
  
  - 同一概念也包含在
    
    新设 React 文档
    
    但我实际上认为 遗留的文件 提供了更清晰的解释。
- " 在你回忆录之前 "
  
  译者:丹·阿布拉莫夫
- “优化再招标的简单手段”
  
  由肯特·多兹(Kent C.

请将这些资源视为可选资源,如果您 *want* 深入到这些东西。 这是绝对不需要的!
