# 锻炼

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/09.01-portals-exercises

## 托斯特谢尔夫门户网站

在第二个项目中,我们建造了一个通用的 `Toast` 从零开始的组件 :

除此以外, `Toast` 组件,我们 *also* 创建 a `ToastShelf` 组件,负责在页面右下角提供一份敬酒者名单。

让我们利用一个门户来确保 `ToastShelf` 组件总是没有问题!

**Acceptance Criteria:**

- 那个
  
  土司舍尔夫
  
  组件应当使用
  
  创建门户
  
  函数从 React DOM 一、导 言
  
  <ol>
  
  )在不同的根节点.
  
  - 你得把这个新根加进
    
    索引.html
    
    文档。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```html
> <!DOCTYPE html>
> <html lang="en">
>   <head>
>     <meta charset="UTF-8">
>     <meta name="viewport" content="width=device-width, initial-scale=1.0">
>     <title>Toast Example</title>
>   </head>
>   <body>
>     <div id="root"></div>
>     <div id="toast-root"></div>
>   </body>
> </html>
> ```
>
> ```jsx
> // ToastShelf.js
> import React from 'react';
> import { createPortal } from 'react-dom';
>
> import { ToastContext } from '../ToastProvider';
> import Toast from '../Toast';
> import styles from './ToastShelf.module.css';
>
> function ToastShelf() {
>   const { toasts } = React.useContext(ToastContext);
>
>   return createPortal(
>     <ol
>       className={styles.wrapper}
>       role="region"
>       aria-live="assertive"
>       aria-label="Notification"
>     >
>       {toasts.map((toast) => (
>         <li
>           key={toast.id}
>           className={styles.toastWrapper}
>         >
>           <Toast
>             id={toast.id}
>             variant={toast.variant}
>           >
>             {toast.message}
>           </Toast>
>         </li>
>       ))}
>     </ol>,
>     document.querySelector('#toast-root')
>   );
> }
>
> export default ToastShelf;
> ```
