# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/03.01-delegating-props-exercises

## A Slider component

In the sandbox below, you'll see that we've built a `Slider` component.

Internally, this component renders an `<input type="range">`, the built-in DOM node for creating ranges and sliders. And so we can think of this `Slider` component as a “supercharged” range input.

Unfortunately, we've only exposed a subset of the attributes we might wish to set on this DOM node through props. **Your mission is to forward all props onto the input**, so that we can treat `<Slider>` as a supercharged range input.

**Acceptance Criteria:**

- The
  
  Slider
  
  component should use the prop delegation technique to forward all unspecified props to the
  
  <input type="range">
  
  that it renders.

**Solution:**

> Video skipped.

**Note:** In addition to sharing my solution, I *also* dig into the implementation of this Slider component a bit in the video above. If you're not familiar with `<input type="range">`, I suggest checking it out!

You can learn more about range inputs [on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range).

> Solution code
>

>
> ```jsx
> import React from 'react';
>
> import styles from './Slider.module.css';
>
> function Slider({ label, ...delegated }) {
>   const id = React.useId();
>
>   return (
>     <div className={styles.wrapper}>
>       <label htmlFor={id} className={styles.label}>
>         {label}
>       </label>
>       <input
>         {...delegated}
>         type="range"
>         id={id}
>         className={styles.slider}
>       />
>     </div>
>   );
> }
>
> export default Slider;
> ```
