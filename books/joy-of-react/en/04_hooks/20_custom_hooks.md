# Custom Hooks

React supports *custom hooks*. This means that in addition to the hooks that come with React, like `useState` and `useEffect`, we can create *our own* hooks, things like `useInterval` and `useOnScroll`.

## Not as scary as it sounds

Custom Hooks are ordinary JavaScript functions that call other Hooks. They package stateful React logic behind a domain-specific name.

Let's revisit a digital clock. Its interval setup and cleanup are correct, but that effect logic makes the component harder to scan:

```jsx
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}
```

Custom hooks allow us to *bundle* multiple React hooks into one. Here's what this looks like:

```jsx
function Clock() {
  const time = useTime();

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
```

I've created a new function called `useTime`, and this function manages everything related to the `time` state, including the effect that keeps it up-to-date!

The function returns the `time` state variable, because that's what is necessary inside the `Clock` component:

```jsx
const time = useTime();
```

There are two advantages to custom hooks:

1. Code organization. By moving the state/effect out of the component, it makes it easier to understand what the `Clock` component does. By giving the hook a name like useTime, we can make clear what it does.
2. Code reuse. Because I've moved this logic into its own function, I can share that function with other components. If any component needs to know what time it is, in a way which is automatically integrated with React state, all I have to do is import this function.

## How this differs from a utility function

At first glance, this might not seem that impressive. After all, we can *already* share logic between components by using plain ol’ JavaScript functions. What makes "custom hooks" special?

It's true that regular functions allow us to reuse logic, but let's look again at this custom hook.

I've highlighted the lines that are "pure JS" logic:

```jsx
function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
```

We do have some "pure" JS stuff here — creating `Date()` objects, starting intervals — but *most* of this stuff is “React logic”.

The thing that makes custom Hooks special is that they can compose React state and Effects.

Our `useTime` Hook isn't designed only to calculate an output from inputs. Its calls to `useState` and `useEffect` attach state and an interval subscription to the component that called it. The Hook's cleanup runs as part of that component's Effect lifecycle.

## Naming and call rules

**One naming rule:** a custom Hook must start with `use` followed by a capital letter, such as `useTime`. If we rename it to `getTime`, we'll get a lint warning:

React Hook "React.useState" is called in function "getTime" that is neither a React function component nor a custom React Hook function.

The [Rules of Hooks](../04_hooks/03_rules_of_hooks.md) allow Hooks to be called from two places:

1. React function components.
2. Other custom Hooks.

Custom Hooks are not an exception to the rules; they are one of the two supported call sites. Both the custom Hook itself and each caller must follow the top-level call-order rule.

## Share logic, not state

Custom Hooks share **stateful logic, not state itself**. If two components call `useTime`, each call has independent Hook state and Effects. To share the same state value, lift it to a common owner or use an appropriate shared store or context.

Here's the code from the example above:

```jsx
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const time = useTime();

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}

export default Clock;
```
