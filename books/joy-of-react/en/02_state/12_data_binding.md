# Data Binding

When building web applications, we often want to sync a bit of state to a particular form input. For example, a "username" field should be bound to the value of a `username` state variable.

This is commonly known as “data binding”. Most front-end frameworks offer a way to bind a particular bit of state to a particular form control.

Here's what this typically looks like in React:

If you'd like, take a few minutes and poke at this. What happens if you change or remove the `value` or `onChange` attributes?

Let's dig into it:

- The `value` attribute works differently in React than it does in HTML.

  - In HTML, `value` sets the default value, and can be edited
  - In React, `value` locks the input to the specified value, and it becomes read-only.
- By setting `value` equal to our `searchTerm` state variable, we ensure that the input will always display the search term.
- Let's add a button that sets the search term to a random number. We see that by clicking this button, the input will be updated to show this new value.
- Essentially, our data binding is 50% complete. The input will always show the value of the `searchTerm` state, even when that value is updated, but the state can't be changed by the input. The binding is only one way.
- When we add an `onChange` handler, we see that the input actually does briefly update to show the new value. The problem is that React will undo that change immediately after the change event fires, before the browser has even had the time to complete a single repaint.
- We can call `setSearchTerm` with the input's current value as a way to persist that edit. When React re-renders, the input will be updated to show the updated value held in state.
- Do we really need `value`? It seems to work with just the onChange listener!

  - Well, this is also a one-way data binding, but it's the opposite of the situation we saw before. The input can update the state, but the state can't update the input. If we click our random number generator button, the state is updated to a new number, but the input doesn't update to show this new value.
  - Similarly, if our state has an initial value like cats, we won't see that initial value unless we control the input by setting value={searchTerm}.

Here is the complete example:

```jsx
import React from 'react';

function SearchForm() {
  const [searchTerm, setSearchTerm] = React.useState('cats!');

  return (
    <>
      <form>
        <label htmlFor="search-input">
          Search:
        </label>
        <input
          type="text"
          id="search-input"
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
      </form>

      <p>
        Search term: {searchTerm}
      </p>

      <button
        onClick={() => setSearchTerm(Math.random())}
      >
        Click me
      </button>
    </>
  );
}

export default SearchForm;
```

> Synthetic events
>
> A correction: React uses a “synthetic” event system. The events are special objects created by React, *not* the standard events used in JavaScript.
>
> Why does React do this? Several reasons:
>
> - It can ensure consistency, removing some edge-case issues with native events being implemented slightly differently between browsers.
> - It can include a few helpful “extras”, to improve the developer experience
> - In earlier versions, this event system had a slight beneficial impact on performance, though those changes have since been removed. If you see references online to “event pooling” or `event.persist()`, you can ignore them, since this system was removed in React 17.
>
> If you ever need to access the “real” event object, you can access it like this:
>
> ```jsx
> <input
>   onChange={(event) => {
>     const realEvent = event.nativeEvent;
>
>     console.log(realEvent); // DOM InputEvent object
>   }}
> />
> ```
>
> If you're particularly curious about events, you can learn more by reading the [official “Events” documentation](https://react.dev/reference/react-dom/components/common#react-event-object).

## Controlled vs. Uncontrolled inputs

When we set the `value` attribute on a form input, we tell React that it should be a *controlled input*. The word “controlled” has a specific definition in React; it means that React is managing the input.

By contrast, if we don't set `value`, the input is an *uncontrolled input*. This means that React doesn't do any management.

There's a golden rule here: **An input should always either be controlled or uncontrolled.** React doesn't like when we flip an element from one to the other.

This can lead to a common footgun. Let's learn about it, so that we can avoid it.

Consider this situation:

```jsx
import React from 'react';

function SignupForm() {
  // No default value:
  const [username, setUsername] = React.useState();

  return (
    <form>
      <label htmlFor="username">
        Select a username:
      </label>
      <input
        type="text"
        id="username"
        value={username}
        onChange={event => {
          setUsername(event.target.value);
        }}
      />
    </form>
  );
}

export default SignupForm;
```

Type in the text input, then inspect the browser console. You should see a warning that begins like this:

**Warning:** A component is changing an uncontrolled input to be controlled.

This is weird, right? This input *is* controlled! We're setting `value={username}` from the very first render!

**Here's the problem:** `username` is undefined at first, since there is no default value in the state hook. Here's a simplified version of what we're doing:

```jsx
const username = undefined;

<input
  type="text"
  id="username"
  value={username}
  onChange={event => {
    setUsername(event.target.value);
  }}
/>
```

When we set `value` to `undefined`, it's the same as not setting it at all. React will treat the input as an *uncontrolled input*.

When the user starts typing in the input, the `onChange` event updates the value of `username` from `undefined` to a string. And so, React flips the element to a *controlled input*, and raises the warning.

**Here's how to solve the problem:** We always want to make sure we're passing a defined `value`. We can do this by initializing `username` to an empty string:

```jsx
// 🚫 Incorrect. `username` will flip from `undefined` to a string:
const [username, setUsername] = React.useState();

// ✅ Correct. `username` will always be a string:
const [username, setUsername] = React.useState('');
```

With this change, our input is being controlled by React state from the very first render, since we're always passing a defined value. Even though empty strings are considered [falsy 👀](../12_javascript_primer/12_truthy_and_falsy.md), they still “count” when it comes to controlling React inputs.

> Actions in React 19
>
> React 19 introduced a new way of working with forms called *Actions.* Here’s what it looks like:
>
> ```jsx
> function ContactForm() {
>   const [error, submitAction, isPending] = React.useActionState(
>     async (previousState, formData) => {
>       const name = formData.get("name");
>       const msg = formData.get("message");
>
>       const error = await sendMessageToServer(name, msg);
>
>       if (error) {
>         return error;
>       }
>
>       return null;
>     },
>     null,
>   );
>
>   return (
>     <form action={submitAction}>
>       <input type="text" name="name" />
>       <textarea name="message" />
>       <button type="submit" disabled={isPending}>Update</button>
>       {error && <p>{error}</p>}
>     </form>
>   );
> }
> ```
>
> In this example the fields are uncontrolled. On submission, the browser collects successful named controls into `FormData` and passes it to the Action. React tracks the pending state and stores the Action's returned error value through `useActionState`.
>
> This can remove one state variable and change handler per field when the interface only needs values at submission time. Related APIs such as `useFormStatus` and `useOptimistic` cover descendant submit controls and optimistic feedback.
>
> **But Actions won’t solve all of our form-related problems.** Consider the first example in this lesson, the search form. In that example, we're *displaying* the user's search term in realtime, below the form:
>
> ![screenshot of the first exercise, showing the search term “cats”](../../images/02_state_12_01_screenshot_of_the_first_exercise_showing_the_search_term_cats.png)
>
> The Action receives the complete form data on submission. If the interface must react to a field *before* submission, store that value in state and use a controlled input. Controlled and uncontrolled fields can coexist; choose per field based on when the application needs its value.
