# Dynamic Updates

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/05-dynamic-updates

So far, all of the examples we've seen involve an animation running right on page load (or after a prescribed delay).

That's not quite the right way to think about it though. There's no rule that says that animations need to happen immediately!

It's more accurate to say that the animation will start as soon as a valid animation is wired up, using the `animation` property. Using JavaScript, we can add that property dynamically, at any point in time:

When the page loads, the `animation` property is set to `undefined`, and so nothing happens. When the user clicks the "Enable animation" button, though, that property is updated to `jump 1000ms infinite`. The moment the `animation` property is set to a valid value, the animation begins.

If the button is clicked again, `animation` is reverted back to `undefined`, and the animation is disabled.

## Playing and pausing

You may have noticed in the example above: disabling the animation can lead to some pretty jarring transitions:

When we remove the `animation` property, all of the CSS in the `from` and `to` blocks evaporates immediately. The element will revert back to its default CSS.

This is known as an “interruption”. `@keyframes` animations don't handle interruptions well.

There is a tool that can help in certain situations, though: **play states.**

Here's an updated example:

```html
import React from 'react';
import styled from 'styled-components';

function App() {
  const [
    animated,
    setAnimated
  ] = React.useState(false);
  
  return (
    <Wrapper>
      <Box
        style={{
          animationPlayState: animated
            ? 'running'
            : 'paused',
        }}
      />
      <button
        onClick={() => {
          setAnimated(!animated);
        }}
      >
        {animated
          ? 'Pause animation'
          : 'Start animation'
        }
      </button>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 32px;
  height: 100vh;
`;

const Box = styled.div`
  width: 80px;
  height: 80px;
  background: slateblue;
  animation: jump 1000ms infinite;
`

export default App;
```

(Quick reminder: styles are "camelCased" when setting them in JavaScript. `animationPlayState` sets the CSS property `animation-play-state`.)

Before, we were dynamically applying and removing the animation altogether. In this updated example, the animation is always applied (inside the `Box` styled-component), but we dynamically toggle it between running and paused.

`paused` works like the pause button on a remote control. Everything freezes in place. Toggling it back to `running` will pick up from where it left off.

`animation-play-state` has [excellent browser support](https://caniuse.com/?search=animation-play-state), going all the way back to IE10.

Not many animations require "pause" functionality, but it's a neat property to have in your back pocket!

## Animations vs. transitions

You might be wondering: when should I use `@keyframes`, and when should I use `transition`?

There are some things that only `@keyframes` can do:

- Looped animations
- Multi-step animations
- pauseable animations

We *can* do some of this stuff from JS, if we really wanted to. But usually, it's simpler to use `@keyframes`.

If an animation needs to run immediately when the page loads or the component mounts, it's easiest to use `@keyframes`.

On the other hand, I reach for `transition` when my CSS will change as a result of some application state or user action. I use it when I want to smooth out an otherwise harsh transition between values.

Both tools serve slightly different purposes, and it takes some practice to build an intuition for which to use when.
