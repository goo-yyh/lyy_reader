# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/05.01-sst-exercises

These exercises are a little bit different. Instead of being given *Acceptance Criteria* and asked to change the code, these exercises are more like **thought experiments.** You'll be shown solutions from previous exercises in the course, and asked to consider whether you think they work, in terms of having a single source of truth.

You're welcome to still make changes to the code if you'd like, but the point of the exercises is to evaluate the code. Does it comply with the idea of having a single source of truth? Why or why not?

## Counter 2.0 Revisited

Back in [Module 2](https://courses.joshwcomeau.com/joy-of-react/02-state/03.04-use-state-exercises), we wired up a “Counter 2.0”, a souped-up version of a typical `Counter` component.

Let's look at our solution through this lens of controlled/uncontrolled components, having a single source of truth. What do you think? Does it follow the rules, or should we make some changes?

**My explanation:**

Video Summary

I chose this example because several students have actually asked about this, wondering if this is a bad practice! Lots of people have heard that copying props into state is an anti-pattern in React, and yet that's what we're doing here.

We have a single state variable, `count`, inside the `Counter` component. Because it's managed within the component (and not in the consumer `App` component), we could say it's an uncontrolled component that is entirely self-managed… but then we have this `initialVal` prop, and this prop does affect the state!

For our single concern (the displayed “count” inside the `Counter`), it does sorta seem like it can be set in two different places.

But here's the thing: the prop is *initialVal*, not *value*. The word “initial” is important.

Let's suppose that `initialVal` was being set to a state variable:

```jsx
import React from 'react';

import Counter from './Counter';

function App() {
  const [val, setVal] = React.useState(10);

  return (
    <>
      <Counter initialVal={val} />

      <button
        onClick={() => {
          setVal(Math.random());
        }}
      >
        Change value
      </button>
    </>
  );
}

export default App;
```

We have a button that randomizes the value of the `val` state variable.

Now, let's suppose we click that button. `val` is set to a random decimal number like 0.96257135. **I don't expect this to affect the UI, however.**

By giving the prop a name like *initialVal*, we're making clear that this prop is only used for the *initialized* value of the `count` state variable.

**Here's how I like to think about it:** From the very first render to the very last, our text input is being controlled by the `count` state variable. That's the source of truth. But that source of truth can be *initialized* to a value specified by the consumer, and passed in as a prop.

There is a precedent for this. Let's consider an uncontrolled text input:

```jsx
<input
  defaultValue="hello world!"
/>
```

The `defaultValue` attribute allows us to specify the initial value being used by an uncontrolled input. When the component first mounts, this value is injected into the DOM, and used for the initial value, but it's still 100% an uncontrolled element; it uses internal DOM state, not React state.

The issue with multiple sources of truth is that it's very hard to *synchronize* between them; it tends to make our code messy and chaotic. In this case, though, there's nothing to synchronize, and so there's no problem.

> Video skipped.

In React, we're 100% allowed to copy props into state as long as it's clear that we're setting the *initial* value, and that changes to that prop won't affect the state.

This isn't just my opinion, this is [according to the React docs](https://reactjs.org/blog/2018/06/07/you-probably-dont-need-derived-state.html#recommendation-fully-uncontrolled-component-with-a-key).
