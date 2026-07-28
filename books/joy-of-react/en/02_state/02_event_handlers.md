# Event Handlers

Before working with React state, we need to understand **events**. Browsers emit events for interactions such as clicks, input, key presses, focus changes, and form submission.

Dynamic applications respond to those events by requesting state changes: clicking an “X” dismisses a notice, while submitting a form may begin a pending state.

In order to respond to an event, we need to listen for it. JavaScript provides a built-in way to do this, with the `addEventListener` method:

```js
const button = document.querySelector('.btn');

function doSomething() {
  // Stuff here
}

button.addEventListener('click', doSomething);
```

This listens for a `click` on the selected `.btn` element. The browser invokes `doSomething` when that event occurs.

The web platform offers another way to do this as well. We can embed our handler right in the HTML:

```html
<button onclick="doSomething()">
  Click me!
</button>
```

React keeps the declarative “handler belongs to this element” shape, but JSX receives a JavaScript function rather than a string of code:

```jsx
function App() {
  function doSomething() {
    // Stuff here
  }

  return (
    <button onClick={doSomething}>
      Click me!
    </button>
  );
}
```

When the button is clicked, React calls `doSomething`.

**Event props are the normal choice for events on rendered elements.** Global targets such as `window` may still require `addEventListener`, but a button's click and an input's change should generally use `onClick`, `onChange`, and related props.

The event-prop approach has three useful properties:

1. **Lifecycle ownership.** React updates or removes the handler with the element. A manually registered listener requires explicit `removeEventListener` cleanup.
2. **Central management.** React can coordinate dispatch and update batching through its event system.
3. **Declarative DOM ownership.** Application code does not need `querySelector` merely to attach a handler to an element it already renders.

> Staying within the abstraction
>
> React normally owns the DOM subtree it renders. If another tool directly rewrites the same nodes, the DOM can diverge from React's state and the next render may overwrite that work.
>
> Direct DOM access is still valid for imperative browser capabilities such as focus, measurement, media playback, or third-party widgets. In those cases, use a ref to identify the node and keep the imperative work synchronized with the component lifecycle.

## Differences from HTML

When we look at the `onChange` prop, it looks very similar to the “in HTML” method of adding event handlers. There are some key differences though.

### Camel Casing

JSX event prop names use camel case. Write `onClick`, with a capital `C`, rather than `onclick`; `onChange`, `onKeyDown`, and `onTransitionEnd` follow the same rule.

Here's the good news: if you forget, you'll get a helpful console warning letting you know about your mistake:

Warning: Invalid event handler property `onclick`. Did you mean `onClick`?

This common mistake tends to be pretty easy to spot. Let's look at another common issue that, unfortunately, is harder to spot.

### Passing a function reference

When working with event handlers in React, we need to pass a *reference* to the function. We don't call the function, like we do in HTML:

```jsx
// ✅ We want to do this:
<button onClick={doSomething} />

// 🚫 Not this:
<button onClick={doSomething()} />
```

When we include the parentheses, we invoke the function right away, the moment the React application is rendered. We don't want to do that; we want to give React a *reference* to the function, so that React can call the function at a later time, when the user clicks on the button.

In case JSX is getting in the way, here's the same code written in compiled JavaScript:

```js
// ✅ Correct.
// Will be called when the user clicks the button.
React.createElement(
  'button',
  {
    onClick: doSomething,
  }
);

// 🚫 Incorrect
// Will be called immediately, when the element is created.
React.createElement(
  'button',
  {
    onClick: doSomething(),
  }
);
```
