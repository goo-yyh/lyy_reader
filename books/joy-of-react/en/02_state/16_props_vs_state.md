# Props Vs. State

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/05-props-vs-state

When learning React, it's normal for the concepts of "props" and "state" to be a bit intermingled. What's the difference between them, exactly? When do you use props, and when do you use state?

In this lesson, our goal is to clarify this common source of confusion.

## Props

“Props” is short for “properties”. At a micro level, they're like the attributes we place on HTML elements, like `class` or `href`:

```html
<a
  class="nav-link"
  href="/category/stuff"
>
```

For example, the `Button` component below takes a “variant” prop. This prop will be used internally to control styling, like how the `class` attribute works in HTML.

Props allow us to customize the behaviour of a given component, so that the exact same component can do different things in different scenarios.

**Props are the inputs to our components**, like arguments passed to a function.

## State

In the example above, our application is completely static. Every time we run this code, we get the same result. This will be true until the heat death of the universe.

But what if we wanted stuff to change over time? That's where state comes in.

Let's tweak our example a bit:

```html
import React from 'react';

import Button from './Button';

function App() {
  const [hasAgreed, setHasAgreed] = React.useState(false);
  
  return (
    <div className="box">
      <p>
        Are you sure you want to continue?
      </p>
      <label htmlFor="confirm-checkbox">
        <span className="required">*</span>
        <input
          id="confirm-checkbox"
          type="checkbox"
          value={hasAgreed}
          onChange={() => setHasAgreed(!hasAgreed)}
        />
        <span>
          I agree with <a href="/terms">the terms</a>.
        </span>
      </label>
      <div className="actions">
        <Button
          variant="secondary"
          isEnabled={true}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          isEnabled={hasAgreed}
        >
          Confirm
        </Button>
      </div>
    </div>
  );
}

export default App;
```

We have a new bit of state, `hasAgreed`, and we need to use that data to power our “Confirm” button. This reveals an important truth about props: **they're the tunnels that allow data to flow through our application.**

Let's dig into this idea.

Video Summary

- React state is used to track data that changes over time. In this case,
  
  hasAgreed
  
  can flip between true/false as the user toggles the checkbox.
- By default, state is only made available to the
  
  current
  
  component. Our
  
  Button.js
  
  component isn't privy to the
  
  hasAgreed
  
  state variable. State isn't global.
- Props allow us to funnel data from one component to another. You can think of it as an interstate highway system for our data, or like a network of tunnels that data can flow through.
- We can pass static values (strings, numbers, boolean values) through props,
  
  or
  
  we can pass dynamic state variables. It doesn't matter to React.

> Video skipped.

> Coming up with the right prop names
>
> Instead of making up an `isEnabled` prop, I could have chosen to name my prop `disabled`, like this:
>
> ```js
> function Button({ variant, disabled, children }) {
>   return (
>     <button
>       className={`${styles.wrapper} ${styles[variant]}`}
>       disabled={disabled}
>     >
>       {children}
>     </button>
>   );
> }
> ```
>
> In fact, this is how I would likely do it in a real-world context, but I chose `isEnabled` in this example to avoid the ambiguity of having two things — our custom prop, and the HTML attribute — both named `disabled`.

> Don't disable buttons
>
> In this example, I disable a button using the `disabled` attribute. I’ve since learned that we generally *don’t* want to disable buttons, since they don’t provide any feedback to the user. It’s not always clear why a button can’t be clicked, and it can lead to very frustrating user experiences.
>
> Instead, buttons should always be clickable, and if they’re clicked before the form is ready to be submitted, we can provide an explanation so that the user knows what they need to fix. Native HTML validation already works like this, and we can use the same pattern for more-complex use cases.
