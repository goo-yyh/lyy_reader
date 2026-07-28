# Pure Components

In the last lesson, we saw how a component will automatically re-render when its parent re-renders, regardless of whether or not its props have changed.

In larger applications, this can lead to performance problems. A single state change might re-render dozens or even hundreds of components, even if only a small fraction of them actually *need* to re-render.

Fortunately, React provides an escape hatch we can use: **the `React.memo` utility.**

Here's what it looks like:

```jsx
function Decoration() {
  return (
    <div className="decoration">
      ⛵️
    </div>
  );
}

const PureDecoration = React.memo(Decoration);

export default PureDecoration;
```

`React.memo` lets React skip a parent-driven render when the component's props are unchanged. By default, React compares each prop with its previous value using `Object.is`.

It takes a component as an argument (`Decoration`) and augments it, giving it a new super-power: **it can selectively ignore re-renders that don't affect it.**

When the parent component re-renders, React can reuse `PureDecoration`'s previous result if none of its props changed.

This is a performance optimization, not a semantic guarantee. A memoized component still renders when its own state changes or when a context it reads changes, and React may render it for other implementation reasons. The component must work correctly without memoization.

This uses a technique known as *memoization*.

It's missing the R, but we can sorta think of it as “memo**r**ization”. The idea is that React will remember the previous snapshot. If none of the props have changed, React will re-use that stale snapshot rather than going through the trouble of generating a brand new one.

Suppose we wrap both `BigCountNumber` and `Decoration` with `React.memo`. When `count` changes, React attempts to render both memoized children.

When `count` changes, we re-render `Counter`, and React will try to render both descendant components.

Because `BigCountNumber` takes `count` as a prop, and because that prop has changed, `BigCountNumber` is re-rendered. But because `Decoration`'s props haven't changed (on account of it not having any), the *original* snapshot is used instead.

I like to pretend that `React.memo` is a bit like a lazy photographer. If you ask it to take 5 photos of the exact same thing, it'll take 1 photo and give you 5 copies of it. The photographer will only snap a new picture when your instructions change.

The following version adds `console.info` so you can observe when the memoized component renders:

```jsx
import React from 'react';

function Decoration() {
  console.info('Decoration render');

  return (
    <div className="decoration">
      ⛵️
    </div>
  );
}

export default React.memo(Decoration);
```

To summarize:

- A component renders on mount and may render after its own state updates, an ancestor render, or a relevant context update.
- By default, a component render continues through its descendants, even if their props are unchanged.
- `React.memo` can skip a parent-driven render when every prop compares equal, but the component's own state and context can still make it render.

> Why isn't this the default behaviour??
>
> You might be wondering why the `React.memo` behaviour isn't the default. Surely we'd improve performance if we skipped rendering components that don't need to be rendered?
>
> I think as developers, we tend to overestimate how expensive re-renders are. In the case of our `Decoration` component, re-renders are lightning quick. If a component has a bunch of props and not a lot of descendants, it can actually be *slower* to check if any of the props have changed compared to re-rendering the component.
>
> Profile before adding `React.memo`; comparing props also costs time, and most renders are inexpensive. In projects that use React Compiler, many of these optimizations can be applied automatically.
