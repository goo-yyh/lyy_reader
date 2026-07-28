# Queued State Updates

Consider a counter whose click handler calls `setCount(count + 1)` and then logs `count`. On the first click, the console prints `0`, not `1`.

Each render receives a snapshot of state. Calling a setter does not mutate the `count` variable captured by the running handler; it queues work for a later render. Every read of `count` in that same handler therefore sees the current snapshot.

The important rule is: **a state update affects a future render, not the JavaScript variables in the render that requested it.**

Here's how to fix the code, so that we have access to the newer value right away:

```jsx
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <>
      <p>
        You've clicked {count} times.
      </p>
      <button
        onClick={() => {
          const nextCount = count + 1;
          setCount(nextCount);

          console.log(nextCount)
        }}
      >
        Click me!
      </button>
    </>
  );
}
```

Instead of passing the expression directly to the setter, calculate and save `nextCount`. The current handler can use that local value immediately, while React uses it for the next render. A `next` prefix is a useful convention for distinguishing the planned value from the current snapshot.

## Why does it work this way?

Given that this is *such* a common stumbling block, it's worth asking why it's set up this way. Wouldn't it be simpler if React updated the state variables right away?

Let's talk about it.

This section digs into how React works when working with multiple state variables.

Here's the code:

```jsx
import React from 'react';

function App() {
  const [user, setUser] = React.useState({ name: 'Alyssa' });
  const [status, setStatus] = React.useState('ready');
  const [confirmationMessage, setConfirmationMessage] = React.useState();

  if (!user) {
    return <p>{confirmationMessage}</p>;
  }

  return (
    <button
      onClick={() => {
        setUser(null);
        setStatus('initial');
        setConfirmationMessage("You have been logged out.");
      }}
    >
      Log Out
    </button>
  );
}

export default App;
```

When the user clicks the big “Log Out” button, here's what happens:

1. The `setUser` function is called. React makes a note of this, assigning itself a metaphorical Jira ticket: `user` will be changed to `null`.
2. Then, on the next line, `setStatus` is called. React edits the Jira ticket, noting that on the next render, two state variables have to change.
3. Finally, `setConfirmationMessage` is called. React edits the ticket again. It now knows the new value for all 3 state variables.

Once this `onClick` handler wraps up, React springs into action, performing all the steps we learned about in the [“Core React Loop” lesson](../02_state/06_core_react_loop.md). It invokes the `App` function, `user` is initialized to `null`, and a paragraph is returned. React deletes the `<button>` DOM node, produces a new `<p>` DOM node, and the re-render is completed.

**Now, let's imagine if state updates were synchronous.**

When the user clicks the button, the click handler would be called, and `setUser(null)` would run. React would *immediately* do the re-render, performing all of the steps we talked about. It calls the `App` function, gets the result, destroys the button, creates a paragraph.

Only after all that, it resumes what it was doing in the `onClick` handler. And, immediately, another re-render is triggered for the `status` variable. And then, after all that, a third re-render for `confirmationMessage`.

We'd be forcing react to do 3x the amount of work, which would take 3x as long. So, it would be a performance liability. But it would also lead to inconsistent / broken UI!

For example: if we did a re-render after the first `setUser` call, `user` would be `null`, but `confirmationMessage` would still be undefined, since we haven't gotten there yet! As a result, we'd wind up with the following JSX:

```jsx
<p>{undefined}</p>
```

Queued updates can be *batched*. React 18 and later batch updates from React events and many other asynchronous boundaries when it is safe to do so, then render a consistent result. The exact scheduling time is an implementation detail; code should depend on render snapshots and updater semantics, not on a millisecond estimate.

When several queued updates derive from the same state value, pass an updater function such as `setCount((current) => current + 1)`. React applies those updater functions in order to the pending value.

Here is the complete example:

```jsx
import React from 'react';

function App() {
  const [user, setUser] = React.useState({ name: 'Alyssa' });
  const [status, setStatus] = React.useState('ready');
  const [confirmationMessage, setConfirmationMessage] = React.useState();

  if (!user) {
    return <p>{confirmationMessage}</p>;
  }

  return (
    <button
      onClick={() => {
        setUser(null);
        setStatus('initial');
        setConfirmationMessage("You have been logged out.");
      }}
    >
      Log Out
    </button>
  );
}

export default App;
```
