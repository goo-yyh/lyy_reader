# Why React Re-Renders

Before learning `useMemo` and `useCallback`, we need a precise model of React's render cycle.

Throughout this course, we've seen how we can call a state setter function (eg. `setCount`, `setUser`) to trigger a re-render. React needs to capture a snapshot of what the UI should look like given this new value for a state variable.

## The basic rule

React renders a component when it first mounts. After that, a component may render because its own state was updated, because an ancestor rendered it again, or because a context it reads changed. By default, when a component renders, React also renders its descendants.

Props are inputs to a render. A changed prop does not independently schedule a child render; the parent renders and produces a new child element with new props. Later, we'll see that `React.memo` can use prop identity to skip some of these parent-driven renders.

Let's look at an example:

In this example, we have 3 components: `App` at the top, which renders `Counter`, which renders `BigCountNumber`.

In React, every state variable is attached to a particular component instance. In this example, we have a single piece of state, `count`, which is associated with the `Counter` component.

Whenever this state changes, `Counter` re-renders. And because `BigCountNumber` is being rendered by `Counter`, it will re-render as well.

When the user increments the count, `Counter` and its child `BigCountNumber` re-render. Their parent, `App`, does not.

Alright, let's clear away *Big Misconception #1*: **The entire app re-renders whenever a state variable changes.**

I know some developers believe that every state change in React forces an application-wide render, but this isn't true. Re-renders only affect the component that owns the state + its descendants (if any). The `App` component, in this example, doesn't have to re-render when the `count` state variable changes.

Rather than memorize this as a rule, though, let's take a step back and see if we can figure out *why* it works this way.

React's “main job” is to keep the application UI in sync with the React state. The point of a re-render is to **figure out what needs to change.**

Let's consider the “Counter” example above. When the `Counter` component first mounts, React renders all the associated elements and comes up with the following sketch for what the DOM should look like:

```html
<main>
  <p>
    <span class="prefix">Count:</span>
    0
  </p>
  <button>
    Increment
  </button>
</main>
```

When the user clicks on the button, the `count` state variable flips from `0` to `1`. How does this affect the UI? Well, that's what we hope to learn from doing another render!

React re-runs the code for the `Counter` and `BigCountNumber` components, and we generate a new picture of the DOM we want:

```html
<main>
  <p>
    <span class="prefix">Count:</span>
    1
  </p>
  <button>
    Increment
  </button>
</main>
```

As we've learned, each render is like a snapshot, a photo that tells us what the UI *should* look like, based on the current application state.

React then compares the snapshots. In this case, it sees that a text node changed from `0` to `1`, so it updates that node during the commit. It then waits for the next update. This is the **core React loop.**

Our `count` state is associated with the `Counter` component. Because data can't flow "up" in a React application, we know that this state change can't possibly affect `<App />`. And so we don't need to re-render that component.

But we *do* need to re-render `Counter`'s child, `BigCountNumber`. This is the component that actually displays the `count` state. If we *don't* render it, we won't know that our paragraph's text node should change from `0` to `1`. We need to include this component in our sketch.

The point of a re-render is to figure out how a state change should affect the user interface. And so we need to re-render all potentially-affected components, to get an accurate snapshot.

## Props and parent renders

Alright, let's talk about *Big Misconception #2*: **A component will re-render because its props change.**

Let's explore with an updated example.

In the code below, our “Counter” app has been given a brand new component, `Decoration`:

```jsx
import React from 'react';

import Decoration from './Decoration';
import BigCountNumber from './BigCountNumber';

function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <main>
      <BigCountNumber count={count} />
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      {/* 👇 This fella is new 👇 */}
      <Decoration />
    </main>
  );
}

export default Counter;
```

(It was getting a bit crowded, having all of the components in a single big file, so I took the liberty of re-organizing. But the overall component structure is the same, aside from the new `Decoration` component.)

Our counter now has a cute lil’ sailboat in the corner, rendered by the `Decoration` component. It doesn't depend on `count`, so it probably won't re-render when `count` changes, right?

Well, er, not quite. Updating `count` causes `Counter`, `BigCountNumber`, and `Decoration` to render again; only `App` is outside the affected subtree.

When a component re-renders, it tries to re-render *all* descendants, regardless of whether they're being passed a particular state variable through props or not.

Now, this seems counter-intuitive... If we aren't passing `count` as a prop to `<Decoration>`, why would it need to re-render??

Here's the answer: it's hard for React to know, with 100% certainty, whether `<Decoration>` depends, directly or indirectly, on the `count` state variable.

React components should be pure: given the same props, state, and context, they should produce the same output.

In the real world, many of our components are impure. It's surprisingly easy to create an impure component. For example:

```jsx
function CurrentTime() {
  const now = new Date();

  return (
    <p>It is currently {now.toString()}</p>
  );
}
```

This component will display a different value whenever it's rendered, since it relies on the current time!

A sneakier version of this problem has to do with refs. If we pass a ref as a prop, React won't be able to tell whether or not we've mutated it since the last render. And so it chooses to re-render, to be on the safe side.

React's #1 goal is to make sure that the UI that the user sees is kept “in sync” with the application state. And so, React will err on the side of *too many* renders. It doesn't want to risk showing the user a stale UI.

So, to refine the misconception: a changed prop is not a separate scheduler for the child. In this example, `<BigCountNumber>` renders because its parent rendered it again. The new `count` prop determines the result of that render, and it becomes important if we add memoization.

An update normally renders the affected component and continues through its descendants so React can compute a complete new snapshot. A descendant can also render independently when its own state or a context it reads changes.

That said, there are some things we can do to optimize this process. We'll learn about our options in the next few lessons.

> Rendering vs. Painting
>
> When discussing this stuff, it’s important to remember that [rendering isn’t the same thing as painting](../02_state/07_rendering_vs_painting.md). A re-render won’t touch the DOM unless something needs to be updated.
>
> Unnecessary re-renders *can* be a performance liability, if the reconciliation process has to compare a large number of React elements. In the lessons that follow, we’ll learn how to solve for this. But I think it’s also important to keep in mind that *most* re-renders are negligible. React is designed to be fast and efficient, and we don’t need to micro-manage it that much!
