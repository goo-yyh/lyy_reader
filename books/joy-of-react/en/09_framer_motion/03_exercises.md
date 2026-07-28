# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/02.01-basics-exercises

## Toggle Component

Let's migrate a cute on/off `<Toggle>` component to use Motion!

Below, you'll find a fully-functional `Toggle` component, but it uses CSS transitions. Your mission is to convert it to use Motion.

**Acceptance Criteria:**

- The animation should use Motion rather than a CSS transition.
- The animation should not happen on mount. It should only animate when the value changes.
- A spring transition should be used. In terms of the specific transition settings, feel free to tinker with
  
  stiffness
  
  and
  
  damping
  
  until you're happy with the results!
  
  - You can use
    
    this handy parameter chooser
    
    to quickly test lots of different stiffness/damping combos.

> How do I do this again?
>
> If you can't remember the exact parameters and things, you can reference the playground in the [previous lesson 👀](https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/02-framer-motion-basics). You can also check out the Motion docs; the [Animation Overview](https://motion.dev/docs/react-animation) and [Transitions](https://motion.dev/docs/react-transitions) pages in particular should come in handy.

**Solution:**

> Video skipped.

> Solution code
>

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
>       {...delegated}
>     >
>       <motion.span
>         className={styles.ball}
>         initial={false}
>         transition={{
>           type: 'spring',
>           stiffness: 500,
>           damping: 40,
>         }}
>         animate={{
>           x: value ? '100%' : '0%',
>         }}
>       />
>     </button>
>   );
> }
>
> export default Toggle;
> ```
