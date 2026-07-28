# Cleanup Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.07-cleanup-exercises

## Fixing previous exercises

Now that we know how to manage cleanup, let's improve our solutions from previous exercises!

### Window dimensions

Update our solution to the “Window dimensions” exercise so that the event listener is cleaned up.

**Acceptance Criteria:**

- The "resize" event listener should be removed inside a cleanup function.

**Solution:**

> Video skipped.

> Solution code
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

### Toasty!

In the “Toasty!” exercise, we implemented an animation using IntersectionObserver, but we never cancel this process!

Here's the code required to stop an IntersectionObserver:

```js
observer.disconnect()
```

**Acceptance Criteria:**

- The IntersectionObserver should be disconnected within the effect's cleanup function.

**Solution:**

> Video skipped.

> Solution code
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
