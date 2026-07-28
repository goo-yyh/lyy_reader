# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/09.01-modal-exercises

## 汉堡导航

在过去几年中,出现了一项共同公约: *the hamburger menu*.

点击或点击汉堡图标会打开导航菜单. 这种模式在移动中特别常见,但在某些桌面站点也可以找到.

在下面,你会找到一个应用 与不完整的汉堡菜单。 你的工作是完成它的实施, 注意考虑这个功能的可用性和可访问性。

**Acceptance Criteria:**

- 当菜单打开时, 焦点应困在模式内( 您可以使用提供的
  
  焦点锁定
  
  页:1
- 当菜单关闭时,焦点应该恢复到最后聚焦的元素.
- 当菜单打开时,滚动应当被禁用(您可以使用提供的)
  
  删除滚动
  
  页:1
- 击中"逃逸"应关闭菜单.
- 点击背景会关闭菜单 。
- 标注结构应当正确,面向屏幕阅读器用户. 这里有一些链接来帮助你:
  
  - ARIA 菜单按钮模式
  - 示例 HTML 执行

**NOTE: We don't want to automatically focus the dismiss button when the menu opens, like we did in the [previous “Modals” lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/09-modals). We'll discuss in the solution video below.**

**Solution:**

> 视频跳过 。

> 寻衅滋事?
>
> 如果你在macOS上使用Firefox或某些版本的Safari,你可能会注意到你无法通过导航链接跟踪. 这是因为Tabbing对这些浏览器的作用不同;您需要持有选项,同时tabbing通过链接循环.
>
> 您可以在此文章中学到更多: [No, Tabbing Is Not Broken](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html).

> 解决方案代码
>

>
> ```jsx
> // Header.js
> import React from 'react';
> import { Menu } from 'react-feather';
>
> import useToggle from './use-toggle';
> import Drawer from './Drawer';
> import VisuallyHidden from './VisuallyHidden';
> import styles from './Header.module.css';
>
> function Header() {
>   const [isMenuOpen, toggleIsMenuOpen] = useToggle(false);
>
>   return (
>     <header>
>       <a href="">Kaboom</a>
>
>       <nav role="navigation" aria-label="Main menu">
>         <button
>           aria-expanded={isMenuOpen}
>           className={styles.hamburgerBtn}
>           onClick={toggleIsMenuOpen}
>         >
>           <Menu aria-hidden="true" focusable="false" />
>           <VisuallyHidden>Open main menu</VisuallyHidden>
>         </button>
>         {isMenuOpen && (
>           <Drawer handleDismiss={toggleIsMenuOpen}>
>             <ul className={styles.navigationList}>
>               <li>
>                 <a href="">Home</a>
>               </li>
>               <li>
>                 <a href="">Gallery</a>
>               </li>
>               <li>
>                 <a href="">Photographers</a>
>               </li>
>               <li>
>                 <a href="">Submit Work</a>
>               </li>
>             </ul>
>           </Drawer>
>         )}
>       </nav>
>     </header>
>   );
> }
>
> export default Header;
> ```
>
> ```jsx
> // Drawer.js
> import React from 'react';
> import { X as Close } from 'react-feather';
> import FocusLock from 'react-focus-lock';
> import { RemoveScroll } from 'react-remove-scroll';
>
> import styles from './Drawer.module.css';
>
> function Drawer({ handleDismiss, children }) {
>   useEscapeKey(handleDismiss);
>
>   return (
>     <FocusLock returnFocus={true}>
>       <RemoveScroll>
>         <div className={styles.wrapper}>
>           <div className={styles.backdrop} onClick={handleDismiss} />
>           <div className={styles.drawer}>
>             <div>{children}</div>
>             <button
>               className={styles.closeBtn}
>               onClick={handleDismiss}
>             >
>               <Close size={18} aria-hidden="true" focusable="false" />{' '}
>               Dismiss
>             </button>
>           </div>
>         </div>
>       </RemoveScroll>
>     </FocusLock>
>   );
> }
>
> function useEscapeKey(callback) {
>   React.useEffect(() => {
>     function handleKeyDown(event) {
>       if (event.code === 'Escape') {
>         callback();
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, [callback]);
> }
>
> export default Drawer;
> ```
