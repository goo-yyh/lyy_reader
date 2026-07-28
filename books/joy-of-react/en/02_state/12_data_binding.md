# Data Binding

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/04.01-data-binding

When building web applications, we often want to sync a bit of state to a particular form input. For example, a "username" field should be bound to the value of a `username` state variable.

This is commonly known as “data binding”. Most front-end frameworks offer a way to bind a particular bit of state to a particular form control.

Here's what this typically looks like in React:

If you'd like, take a few minutes and poke at this. What happens if you change or remove the `value` or `onChange` attributes?

Let's dig into it:

Video Summary

- The
  
  value
  
  attribute works differently in React than it does in HTML.
  
  - In HTML,
    
    value
    
    sets the default value, and can be edited
  - In React,
    
    value
    
    locks the input to the specified value, and it becomes read-only.
- By setting
  
  value
  
  equal to our
  
  searchTerm
  
  state variable, we ensure that the input will
  
  always
  
  display the search term.
- Let's add a button that sets the search term to a random number. We see that by clicking this button, the input will be updated to show this new value.
- Essentially, our data binding is 50% complete. The input will always show the value of the
  
  searchTerm
  
  state, even when that value is updated,
  
  but
  
  the state can't be changed by the input. The binding is only one way.
- When we add an
  
  onChange
  
  handler, we see that the input actually does
  
  briefly
  
  update to show the new value. The problem is that React will undo that change immediately after the change event fires, before the browser has even had the time to complete a single repaint.
- We can call
  
  setSearchTerm
  
  with the input's current value as a way to persist that edit. When React re-renders, the input will be updated to show the updated value held in state.
- Do we really need
  
  value
  
  ?
  
  It seems to work with just the onChange listener!
  
  - Well, this is also a one-way data binding, but it's the opposite of the situation we saw before. The input can update the state, but the state can't update the input. If we click our random number generator button, the state is updated to a new number, but the input doesn't update to show this new value.
  - Similarly, if our state has an initial value like
    
    cats
    
    , we won't see that initial value unless we control the input by setting
    
    value={searchTerm}
    
    .

> Video skipped.

Here's the sandbox from the end of the video:

```html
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
> I mentioned in the video above that React uses a “synthetic” event system. The events are special objects created by React, *not* the standard events used in JavaScript.
>
> Why does React do this? Several reasons:
>
> - It can ensure consistency, removing some edge-case issues with native events being implemented slightly differently between browsers.
> - It can include a few helpful “extras”, to improve the developer experience
> - In earlier versions, this event system had a slight beneficial impact on performance, though those changes have since been removed. If you see references online to “event pooling” or
>
>   event.persist()
>
>   , you can ignore them, since this system was removed in React 17.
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

```html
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

Try typing in the text input, and then switch to the “Console” tab. You should see a warning that begins like this:

**Warning:** A component is changing an uncontrolled input to be controlled.

This is weird, right? This input *is* controlled! We're setting `value={username}` from the very first render!

**Here's the problem:** `username` is undefined at first, since there is no default value in the state hook. Here's a simplified version of what we're doing:

```js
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

With this change, our input is being controlled by React state from the very first render, since we're always passing a defined value. Even though empty strings are considered [falsy 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/09-truthy-falsy), they still “count” when it comes to controlling React inputs.

> Actions in React 19
>
> React 19 introduced a new way of working with forms called *Actions.* Here’s what it looks like:
>
> ```jsx
> function ContactForm() {
>   const [error, submitAction, isPending] = React.useActionState(
>     async (previousState, formData) => {
>       const name = formData.get("name");
>       const msg = formData.get("message")
>
>       const error = await sendMessageToServer(name, msg);
>
>       if (error) {
>         return error;
>       }
>
>       redirect("/path");
>       return null;
>     },
>     null,
>   );
>
>   return (
>     <form action={submitAction}>
>       <input type="text" name="name" />
>       <textarea type="text" name="message" />
>       <button type="submit" disabled={isPending}>Update</button>
>       {error && <p>{error}</p>}
>     </form>
>   );
> }
> ```
>
> As discussed in the [“About React 19” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-about-react-19), this course doesn’t yet cover the Actions API. If/when this API is adopted by the community, I will likely add some content to this course. But even if that becomes the case, the stuff you’re learning in these lessons will still be relevant.
>
> With Actions, we don’t use controlled inputs at all. There is no data binding; instead, React collects all of the data from all of the inputs when the form is *submitted.* We can then do whatever we need with this data (eg. sending it to the server).
>
> The main advantage of this method is that it’s less tedious, since we don’t have to set up state variables for every single form field. For long forms with lots of fields, this can be a bit of a timesaver. Actions also includes additional abstractions to help with things like optimistic updates (changing the UI before that change has been confirmed by the server).
>
> **But Actions won’t solve all of our form-related problems.** Consider the first example in this lesson, the search form. In that example, we're *displaying* the user's search term in realtime, below the form:
>
> ![screenshot of the first exercise, showing the search term “cats”](../../images/02_state_12_01_screenshot_of_the_first_exercise_showing_the_search_term_cats.png)
>
> With Actions, we only have access to the form data on submit. If we want to do something with it *before* submitting the form, we’ll need to store it in state. And so in cases like this, we’d still want to use a controlled input, even if we adopt Actions for other forms.
