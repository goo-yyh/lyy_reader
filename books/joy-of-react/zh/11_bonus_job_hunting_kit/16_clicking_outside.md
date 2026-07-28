# 点击外部

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.08-use-on-click-outside-hook

在这个挑战中,您将构建一个自定义的钩子,允许我们在用户点击时运行一些代码 *outside* 特定 DOM 节点。

具体地说,你会用这个钩子来实施一个可以通过点击外部而解脱的弹出式:

## 困难

这就是事情开始变得困难得多的地方。 这一挑战涉及到与现代企业合作的一些最复杂的部分。 React.

你可能无法 *fully* 解决这个问题, 但一如既往, 这不是最重要的事情。 大多数的采访者都会留下深刻的印象,即使你只经历了这个挑战的中途,但你可以展示你的思考过程,并取得一些良好的进展.

## 规则

- 允许您访问 Google 一般帮助( 例如抬头) JavaScript 但请不要寻找这个特殊问题的全面解决办法。 采访者想看看你能不能自己解决!
- 无第三方包.
- 你不应该禁用任何ESLint规则.

## 游戏场

> 提示
>
> 在这项工作中我们需要回答的核心问题是:“用户是否点击了当时的某一要素? *inside* 弹珠,或 *outside* 弹珠?”
>
> 为了回答这个问题,我们需要捕捉到一个引用 流行乐节点,并存储在裁判。
>
> 然后,我们需要听 点击 `window` 对象。 这应被视为副作用。

> 提示
>
> 你可以检查一个 DOM 节点是另一个节点的后代 DOM 带节点 [.contains method](https://developer.mozilla.org/en-US/docs/Web/API/Node/contains).
>
> 你应该把这种方法叫做 DOM 在裁判室抓获的节点 您可以获得用户点击的节点 `event.target`.

> 提示
>
> 这个问题最狡猾的一面是 `<button>` 不在弹簧管里 在尝试中,我最终陷入了这样的情况: *open* 弹出器结束了 *closing* 是因为我点击了弹珠窗外
>
> 你可以通过移动 `ref` 属性给父节点,其中既包括弹出符,也包括按钮。

## 我的尝试

> 视频跳过 。

> 尝试代码
>

>
> 下面是视频的最终代码, 有一些小位的抛光(例如去除) `console.log`):
>
> ```jsx
> import React from 'react';
>
> function useOnClickOutside(ref, callback) {
>   React.useEffect(() => {
>     function handleClick(event) {
>       if (
>         ref.current &&
>         !ref.current.contains(event.target)
>       ) {
>         callback();
>       }
>     }
>
>     window.addEventListener('click', handleClick);
>
>     return () => {
>       window.removeEventListener('click', handleClick);
>     };
>   }, [ref, callback]);
> }
>
> function App() {
>   const [isOpen, setIsOpen] = React.useState(false);
>
>   const accountPopoverRef = React.useRef();
>
>   const handleClickOutside = React.useCallback(() => {
>     setIsOpen(false);
>   }, []);
>
>   useOnClickOutside(
>     accountPopoverRef,
>     handleClickOutside
>   );
>
>   return (
>     <div className="wrapper">
>       <div ref={accountPopoverRef}>
>         <button
>           className="account-toggle-trigger"
>           aria-label="Toggle account dropdown"
>           onClick={(event) => {
>             setIsOpen(true);
>           }}
>         >
>           <img alt="" src="https://sandpack-bundler.vercel.app/img/avatars/005.png" />
>         </button>
>
>         {isOpen && (
>           <div className="popover">
>             <ul className="account-links">
>               <li>
>                 <a href="/account">My Account</a>
>               </li>
>               <li>
>                 <a href="/stats">Statistics</a>
>               </li>
>               <li>
>                 <a href="/logout">Log out</a>
>               </li>
>             </ul>
>           </div>
>         )}
>       </div>
>     </div>
>   );
> }
>
> export default App;
> ```
