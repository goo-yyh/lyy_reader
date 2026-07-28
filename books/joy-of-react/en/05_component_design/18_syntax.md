# Syntax

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.02-syntax

As an example, let's suppose we have a `favouriteColor` held in state, and we want to make it available to every component in the application, using context.

There are two steps: **providing** and **consuming.**

### Step 1: Providing

In Step 1, we use a *provider* to make a particular value available through context. We do this by wrapping our application in a Provider component, which we get from React when creating a context.

Here's what it looks like:

```jsx
// App.js
import React from 'react';

import Home from './Home';

// Create a new context
export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor
  ] = React.useState('#EBDEFB');

  // Wrap everything `App` would normally render inside
  // a Provider, and pass our `favouriteColor` state
  // variable as the value:
  return (
    <FavouriteColorContext.Provider value={favouriteColor}>
      <Home />
    </FavouriteColorContext.Provider>
  );
}

export default App;
```

First, we create a “context” with the `React.createContext()` method.

A “context” can be thought of as a channel, a radio frequency we can use to broadcast data down through the app. It's the vehicle we use to deliver a value from one spot to another.

More concretely, `FavouriteColorContext` is a plain ol’ JavaScript object. It includes a bunch of stuff that React uses internally. It also includes a `Provider` component for us to render.

When we render `<FavouriteColorContext.Provider>`, we start broadcasting a value, making it available to any descendant component. In this case, we're broadcasting the `favouriteColor` state variable.

Often, Provider components are kept at the very top of our applications, so that their broadcast can reach anywhere in the app.

> Slight improvement in React 19
>
> In React 19, the context object itself functions as the provider:
>
> ```jsx
> export const ThemeContext = React.createContext();
>
> function App() {
>   return (
>     <ThemeContext value={/* ... */}>
>       <Home />
>     </ThemeContext>
>   );
> }
> ```
>
> Instead of rendering `<ThemeContext.Provider>`, you can save a few characters and render `<ThemeContext>` instead. `.Provider` is no longer required.
>
> Fortunately, your existing React 18 code will still work just fine in React 19; the `.Provider` suffix is still supported, even if it’s no longer necessary. The React team has signaled that they will provide a codemod? to do this conversion automatically.

### Step 2: Consuming

When we want to access this value, we do so like this:

```jsx
import { FavouriteColorContext } from './App';

function Sidebar() {
  const favouriteColor = React.useContext(FavouriteColorContext);
}
```

`useContext` is a hook designed to “plug in” to a particular context and pluck out its current value. In this case, we're handing it the `FavouriteColorContext` object we created in `App`, and it's grabbing the `favouriteColor` value that was funneled through.

To extend the channel/frequency analogy, `useContext` is like a radio. By passing it the `FavouriteColorContext` value, we're tuning this radio to the correct frequency, and the `favouriteColor` music starts playing.

> Slight improvement in React 19
>
> In React 19, we can use the new `use` hook to consume context:
>
> ```diff
> import { FavouriteColorContext } from './App';
>
> function Sidebar() {
> - const favouriteColor = React.useContext(FavouriteColorContext);
> + const favouriteColor = React.use(FavouriteColorContext);
> }
> ```
>
> The [new `use` hook](https://react.dev/reference/react/use) is designed to let us pluck values either from context or from a Promise (though the latter only works with specific data-fetching libraries).
>
> Unlike other React hooks, `use` *can* be used conditionally. This means that, unlike `useContext`, we can use it after an early return:
>
> ```jsx
> function SomeComponent({ isEnabled, children }) {
>   if (!isEnabled) {
>     return null;
>   }
>
>   // ✅ No problems with this hook after the early return:
>   const theme = use(ThemeContext);
>
>   return (
>     <div style={{ color: theme.color }}>
>       {children}
>     </div>
>   );
> }
> ```

---

Here's a sandbox that implements this pattern. Take a few minutes and poke around, getting a feel for how it's set up and how it works!

```html
import React from 'react';

import Home from './Home';

export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor,
  ] = React.useState('#EBDEFB');

  return (
    <FavouriteColorContext.Provider
      value={favouriteColor}
    >
      <Home />
    </FavouriteColorContext.Provider>
  );
}

export default App;
```

## Updating values in context

In the example above, the `favouriteColor` state variable is being passed through context as a read-only value. There is no way to change that value.

What if we wanted to allow some descendant to be able to change the color?

We can solve for this by **passing the setter function through context as well**. This is similar to the pattern we learned in the [Lifting State Up lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/08-lifting-state-up).

Here's an updated sandbox. Notice that the `Sidebar` component now uses both the current state value *and* the setter function, to allow the user to change the sidebar's color:

```html
import React from 'react';

import Home from './Home';

export const FavouriteColorContext = React.createContext();

function App() {
  const [
    favouriteColor,
    setFavouriteColor
  ] = React.useState('#EBDEFB');

  // Pass an object through context, containing both
  // the state value and the state-setter function.
  const value = {
    favouriteColor,
    setFavouriteColor,
  }

  return (
    <FavouriteColorContext.Provider value={value}>
      <Home />
    </FavouriteColorContext.Provider>
  )
}

export default App;
```

In practice, we almost always pass an object through context, since this allows us to package up multiple values together.

**And so, here's the basic formula:**

1. Create a new context with
  
  React.createContext
  
  .
2. Use the
  
  Provider
  
  component, from that context, to wrap around the application. Pass it a bundle of values that you need in other parts of the app.
3. Pluck the data you need from context, with the
  
  useContext
  
  hook.

In the next lesson, we'll get some practice!

> When to use context
>
> **You might be wondering:** when should we use context to pass state around the application, and when should we use prop-drilling?
>
> Context is most commonly used for *global state*. The term “global state” is used for state that is needed across many different parts of the application, like the color theme, or the currently-logged-in user. This is in contrast to *local state*, which is only used in a single place within the application.
>
> That said, there's a spectrum between local state and global state; it isn't binary! And so it's not quite as simple as *“use context for global state”*.
>
> **Here's my rule of thumb:** If I find I keep having to pass a prop *through* a component, I should probably use context for it.
>
> For example, consider this component:
>
> ```jsx
> function AccountSettings({ user }) {
>   return (
>     <section>
>       <UserProfile user={user} />
>     </section>
>   );
> }
> ```
>
> The `AccountSettings` component doesn't actually use the `user` prop, it passes it right along to `UserProfile`.
>
> I don't mind doing this sometimes, but if I find I *keep* having to pass a specific prop along, it's a sign that I should probably switch to context.
>
> This is the strategy that works best for me, but this is subjective, and there's no right/wrong answer!
