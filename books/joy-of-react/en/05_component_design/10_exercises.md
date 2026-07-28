# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/04.01-forwardref-exercises

## (Optional lesson)

> Optional exercises
>
> As mentioned in the previous lesson, `forwardRef` is no longer required in React 19, since React 19 treats `ref` the same as any other prop.
>
> If you know you’ll be working exclusively with React 19+, feel free to skip these exercises. That said, plenty of companies are still using older versions of React. If your workplace hasn’t yet updated to React 19+, it’s a good idea for you to get some practice with this stuff!
>
> **The playgrounds in this lesson use React 18.**

## Supercharged Button

Alright, let's get some practice forwarding refs along!

In the sandbox below, we have a `<Button>` component, and we want to set it up to be a “supercharged” button. This means that we should be able to capture a reference to it, as well as forward all props along to it.

**Acceptance Criteria:**

- When hovering or focusing the button in the DOM, it should log "Captured ref: HTMLElement" in the console.
- There should be no console warnings.

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
>
> import styles from './Button.module.css';
>
> function Button({ children, ...delegated }, ref) {
>   return (
>     <button
>       ref={ref}
>       {...delegated}
>       className={styles.btn}
>     >
>       {children}
>     </button>
>   );
> }
>
> export default React.forwardRef(Button);
> ```
