# Cleanup Exercises

## Fixing previous exercises

The following exercises add symmetrical cleanup to two long-running processes from earlier lessons. Do not verify only that each feature starts; repeatedly mount and unmount the component to confirm that listeners and observers do not accumulate.

### Window dimensions

Update our solution to the “Window dimensions” exercise so that the event listener is cleaned up.

**Acceptance Criteria:**

- The "resize" event listener should be removed inside a cleanup function.
- Setup and cleanup should use the same event name and the same `handleResize` function reference.
- A development Strict Mode check should still leave only one active listener.

**Solution:**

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

`handleResize` is created inside the Effect, so the cleanup closure receives the exact same function reference. The empty dependency array is accurate because the subscription does not read changing props or state.

This example assumes client-only rendering because its initial state reads `window`. In an application that renders on the server, provide a stable initial value and read the real viewport dimensions after the component mounts.

### Toasty!

In the “Toasty!” exercise, we implemented an animation using IntersectionObserver, but we never cancel this process!

Here's the code required to stop an IntersectionObserver:

```js
observer.disconnect()
```

**Acceptance Criteria:**

- The IntersectionObserver should be disconnected within the effect's cleanup function.
- Repeated mounts should never leave an old observer active.

**Solution:**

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

Effects run after the DOM has been committed, so `wrapperRef.current` normally points to the container when observation begins. `disconnect()` stops every target owned by that observer and forms a complete counterpart to setup.
