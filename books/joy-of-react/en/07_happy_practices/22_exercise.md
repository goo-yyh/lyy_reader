# Exercise

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/09.01-portals-exercises

## ToastShelf portal

In the 2nd project, we built a generic `Toast` component from scratch:

In addition to the `Toast` component, we *also* created a `ToastShelf` component, which was responsible for rendering a list of toasts in the bottom-right corner of the page.

Let's use a portal to ensure that the `ToastShelf` component always renders without issue!

**Acceptance Criteria:**

- The
  
  ToastShelf
  
  component should use the
  
  createPortal
  
  function from React DOM to render its contents (the
  
  <ol>
  
  ) in a different root node.
  
  - You'll need to add this new root to the
    
    index.html
    
    file.

**Solution:**

> Video skipped.

> Solution code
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
