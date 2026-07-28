# Layout Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/03.01-layout-exercises

## Toggle, Revisited

Earlier, we saw how to build a `<Toggle />` component using Motion:

We solved it in that example using the `animate` property, but now that we know about *layout animations,* there might be a better way!

Your mission is to update the code below so that it uses layout animations.

**Acceptance Criteria:**

- The
  
  Toggle
  
  component should not use the
  
  animate
  
  property. Instead, the ball's position should be controlled with CSS, and it should be animated using a layout animation.

**Solution:**

> Video skipped.

> Solution code
>

>
> First, let’s make a small change to the CSS:
>
> ```css
> /* /Toggle.module.css */
> .wrapper {
>   display: flex;
>   width: 200px;
>   height: 50px;
>   border-radius: 1000px;
>   border: none;
>   padding: 6px;
>   border: 3px solid white;
>   background: transparent;
>   cursor: pointer;
>   box-sizing: content-box;
>   outline-offset: 6px;
> }
> ```
>
> By switching to Flexbox, we can use the `justify-content` property to flip the ball’s location, and use layout animations to animate that change:
>
> ```jsx
> import React from 'react';
> import { motion } from 'motion/react';
>
> import styles from './Toggle.module.css';
>
> function Toggle({ value, onChange, ...delegated }) {
>   return (
>     <button
>       type="button"
>       role="switch"
>       aria-checked={value}
>       className={styles.wrapper}
>       onClick={() => onChange(!value)}
>       style={{
>         justifyContent: value ? 'flex-end' : 'flex-start'
>       }}
>       {...delegated}
>     >
>       <motion.span
>         className={styles.ball}
>         layout={true}
>         transition={{
>           type: 'spring',
>           stiffness: 500,
>           damping: 40,
>         }}
>       />
>     </button>
>   );
> }
>
> export default Toggle;
> ```
