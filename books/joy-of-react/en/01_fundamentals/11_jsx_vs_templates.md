# JSX vs. Templates

JSX is often compared with template languages such as Handlebars, EJS, or Pug. Both mix markup with dynamic values, but they produce and evaluate different things.

## Comparing JSX to template languages

For comparison, let's imagine we have a Handlebars template like this:

```html
<div>
  {{#if user}}
    <h1>{{user.name}}</h1>
  {{/if}}
</div>
```

Handlebars compiles the template into a render function. Calling that function with data evaluates helpers such as `#if` and produces an HTML string. For a user named Sujata, the result is `"<div><h1>Sujata</h1></div>"`.

Template languages also generally have a custom DSL, with special syntax and keywords. In the example above, `#if` is a built-in helper that will conditionally render some children. Another helper, `#each`, will iterate through an array.

With JSX, the build tool transforms markup syntax into JavaScript expressions. It does not decide whether `user` exists during the build. That condition is evaluated whenever the component renders:

```jsx
<div>
  {user && <h1>{user.name}</h1>}
</div>
```

And here's what it compiles to:

```js
React.createElement(
  'div',
  {},
  user && React.createElement(
    'h1',
    {},
    user.name
  )
);
```

The generated code still contains `user && ...`; the condition has not been resolved by the JSX transform.

The practical distinction is:

- A string-template engine evaluates its own expression or helper syntax against data and commonly produces text or HTML.
- JSX becomes ordinary JavaScript expressions that create React elements. Component rendering evaluates the surrounding JavaScript; React later reconciles those element descriptions with the target renderer.

JSX therefore uses JavaScript operators and methods for conditions and iteration, including `.filter`, `.map`, `.slice`, and `.reduce`. Template systems vary: some deliberately expose a small helper language, while others support richer expressions. Neither model is universally better; the important point is to know when expressions run and what output the system produces.
