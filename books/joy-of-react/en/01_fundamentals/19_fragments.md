# Fragments

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/05-fragments

Let's suppose we want to wind up with the following HTML:

```html
<h1>Welcome to my homepage!</h1>
<p>Don't forget to sign the guestbook!</p>
```

We copy/paste this HTML into our React application, turning it into JSX. **We wind up getting an error though:**

The error message is telling us to use a “JSX fragment”, and we'll learn all about that shortly. But first, let's take a moment and think about it. **Why does this produce an error?**

Spend a couple minutes tinkering with the problem. Can you figure out why this is invalid?

> Hint
>
> JSX can obscure what's really going on here. Try converting the JSX to `React.createElement` function calls! It might help illustrate the problem.

After poking at the problem for a couple of minutes, watch this video for an explanation:

Video Summary

This is one of those situations where the JSX obscures what the real issue is. If we convert it into pure JS, the issue becomes a bit more clear:

```js
function App() {
  return (
    React.createElement('h1', {}, 'Welcome to my homepage!')
    React.createElement('p', {}, "Don't forget to sign...")
  );
}
```

We have two separate `React.createElement` function calls, and we're trying to return *both* of them. This isn't allowed in JavaScript!

To move away from React altogether, it's the equivalent of trying to do this:

```js
function something() {
  let arr = [1, 2, 3];

  return (
    arr.push(4)
    arr.push(5)
  );
}
```

Return statements have space for a single expression, but we're packing two expressions in there! For more information, check out the [Statements Vs. Expressions 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions) reference lesson.

> Video skipped.

So, that's why this code is invalid. How can we fix it?

One option is to wrap both React elements in a div:

```jsx
return (
  <div>
    <h1>Welcome to my homepage!</h1>
    <p>Don't forget to sign the guestbook!</p>
  </div>
);
```

If we examine the raw JS, we see that we're no longer returning multiple expressions:

```js
return (
  React.createElement(
    'div',
    {},
    React.createElement('h1', {}, 'Welcome…'),
    React.createElement('p', {}, "Don't forget…"),
  );
);
```

So, this fixes the syntax error, but it's not really ideal. It pollutes the DOM with unnecessary elements. And it can even lead to accessibility and layout issues, like this:

```html
import React from 'react';

function App() {
  return (
    <ul>
      <ListItems />
      <li>Item 3</li>
      <li>Item 4</li>
    </ul>
  );
}

function ListItems() {
  return (
    <div>
      <li>Item 1</li>
      <li>Item 2</li>
    </div>
  );
}

export default App;
```

In this example, the list items are meant to be displayed in a single row, but the `<div>` breaks the Flexbox algorithm. It also produces **invalid markup**, which means that it might cause problems for folks who rely on assistive technologies like screen readers.

**Fortunately, there's a better way.** We can use *fragments*.

A fragment is a special React component that does not produce a DOM node. It looks like this:

```html
import React from 'react';

function App() {
  return (
    <React.Fragment>
      <h1>Welcome to my homepage!</h1>
      <p>Don't forget to sign the guestbook!</p>
    </React.Fragment>
  );
}

export default App;
```

If we inspect the output in our developer tools, we see that our two HTML elements, `<h1>` and `<p>`, sit directly inside the container element (`<div id="root">`):

![Screenshot of the DOM structure from the above code playground](../../images/01_fundamentals_19_01_screenshot_of_the_dom_structure_from_the_above_code_playground.png)

Fragments allow us to respect the rules of JavaScript without polluting the HTML. They're a great option!

## Shorthand

React fragments can also be created using the following syntax:

```jsx
return (
  <>
    <h1>Welcome to my homepage!</h1>
    <p>Don't forget to sign the guestbook!</p>
  </>
);
```

This shorthand syntax might seem a bit more magical / strange, but I kinda like it. It shows that it's an "empty" HTML tag.

Either way, the JSX will compile to the exact same JavaScript:

```js
React.createElement(
  React.Fragment,
  {},
  /* Children here */
);
```

The React team included this special component specifically to allow us to return multiple elements from a component without polluting the DOM. It's a great tool!
