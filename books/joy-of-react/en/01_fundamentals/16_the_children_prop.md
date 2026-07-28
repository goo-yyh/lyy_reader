# The Children Prop

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.04-children

Let's suppose that we're building a custom *button* component. It should look and act just like a regular HTML button, but it should have a red background and white text.

We could write it like this:

```jsx
function RedButton({ contents }) {
  return (
    <button
      style={{
        color: 'white',
        backgroundColor: 'red',
      }}
    >
      {contents}
    </button>
  );
}
```

…And then we'd use it like this:

```jsx
root.render(
  <RedButton contents="Don't click me" />
);
```

This works… but it feels a bit funny, doesn't it? It's quite different from how we use a typical HTML button, where the content goes in-between the open and close tags:

```html
<button>
  Don't click me
</button>
```

As a nice bit of syntactic sugar?, React lets us do the same thing with our custom components:

```jsx
root.render(
  <RedButton>
    Don't click me
  </RedButton>
);
```

When we do this, we can access the children through the `children` prop:

```jsx
function RedButton({ children }) {
  return (
    <button
      style={{
        color: 'white',
        backgroundColor: 'red',
      }}
    >
      {children}
    </button>
  );
}
```

This is a quality-of-life thing that React does for us. When we pass something between the open and close tags, React will automatically supply that value to us under `children`.

We can see this when we examine the React element produced:

```html
import React from 'react';

const element = (
  <div>
    Hello World
  </div>
);

console.log(element);
```

`children` is a special value, a “reserved word” when it comes to props.

**But it's not *that* special.** I think a lot of newcomers to React think that `children` is somehow distinct or different from other props. In fact, it's exactly the same.

If we wanted to, we could pass `children` in the "traditional" way. It's clunky, but the outcome is the same:

```jsx
// This element:
<div children="Hello world!" />

// …is equivalent to this one:
<div>
  Hello world!
</div>
```

And so, we're given a special bit of syntax, to make JSX feel more like HTML, but fundamentally, the `children` prop is the same as any other prop. There's nothing special or magical about it.

> What if both?
>
> What happens if we pass *both* forms of the children prop?
>
> Well, let's give it a shot:
>
> ```html
> import React from 'react';
> import { createRoot } from 'react-dom/client';
>
> const element = (
>   <div children="As an attribute">
>   </div>
> );
>
> const root = createRoot(
>   document.querySelector('#root')
> );
> root.render(element);
> ```
>
> It appears that React chooses to prioritize the `children` passed in-between the open/close tags. This seems like the right call to me, since that's the more-conventional way to set an element's children.
>
> To understand what’s going on here, let’s consider what the compiled JavaScript code would look like in this case:
>
> ```js
> const element = React.createElement(
>   'div',
>   {
>     children: 'As an attribute',
>   },
>   'Between the brackets',
> );
> ```
>
> The `createElement` function receives both sets of children, and React decides to prioritize the between-the-brackets one. Discord user Theo found the [specific point](https://github.com/facebook/react/blob/main/packages/react/src/jsx/ReactJSXElement.js#L687) in React’s source code where this decision is made.
