# Props

So far, our `FriendlyGreeting` component is kinda cool, but it isn't terribly useful. Every time we render `<FriendlyGreeting />`, we get the exact same result. It isn't flexible at all!

Thankfully, components have a thing called *props*. Props are like arguments to a function: they allow us to pass data to our components, so that the components can include customizations based on the data.

Props are a common stumbling block when learning React, so it is normal for the concept to take a while to “click”.

Alright, so let's suppose we want to tweak our greeting to take a person's name, so that we can greet them!

- Using expression slots, we can change the content to `Greetings, {name}`. But where do we get the `name` value from?
- React piggybacks on the HTML pattern of passing data to elements. If we wanted to add an ID to an element, we'd write `<div id="some-div">`. We can do the same thing with React elements: `<FriendlyGreeting name="Alex" />`.
- When React renders, it'll collect all of the props into a `props` object. So, we can access the `name` value by specifying `{props.name}` in the JSX.
- It's much more common in the React community to use destructuring assignment.
- React can feel magical because a prop applied to an element somehow reaches the component function. The explanation below unpacks how React takes the data passed to `render()` and supplies it to the component.

In the example, we use *destructuring assignment* to extract props from the function parameter. If you haven't seen this syntax before, it looks pretty wild. You can learn more about it in the [Object Destructuring 👀](../12_javascript_primer/06_object_destructuring.md) lesson from the JavaScript Primer reference module.

Here is the complete example:

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

function FriendlyGreeting({ name }) {
  return (
    <p
      style={{
        fontSize: '1.25rem',
        textAlign: 'center',
        color: 'sienna',
      }}
    >
      Greetings, {name}!
    </p>
  );
}

// This example uses the React 19 API:
const root = createRoot(document.querySelector('#root'));

root.render(
  <div>
    <FriendlyGreeting name="Alex" />
    <FriendlyGreeting name="Anita" />
    <FriendlyGreeting name="Rahul" />
  </div>
);
```

## Default values

Let's suppose we're working on our `FriendlyGreeting` component. We want to greet the user, but there's a problem: **We don't know everyone's name.**

An application may know a subscriber's address but not their preferred name. In that case, the greeting needs a fallback value:

```text
// If I know their name:
Hey Alex!

// If not:
Hey there!
```

We *could* do this in React with the `||` operator, like this:

```jsx
function FriendlyGreeting({ name }) {
  return (
    <p>
      Hey {name || 'there'}!
    </p>
  );
}
```

If `name` is provided, it'll be used. Otherwise, we'll fall back and use “there”.

This method works, but there's **an even better way** to do this in React. We can specify default values for each prop:

```jsx
function FriendlyGreeting({ name = 'there' }) {
  return (
    <p>
      Hey {name}
    </p>
  );
}
```

There are a couple of benefits to this approach:

- If we have multiple props with default values, we can see all of the defaults in the same place, rather than having them sprinkled around the component
- The default value is “locked in”. We don't have to remember to add the fallback check everywhere we reference the `name` prop.
- The `||` operator will occasionally surprise us by using the default value even when we've supplied a value! This can happen when the supplied value is falsy 👀.

As a result, it's become a well-established convention to specify default values within the prop object.

Here's another example. We have a decorative “HorizontalRule” component, essentially a way to draw a line between sections. It has a default width of 100px, but we can override that value:

```jsx
function HorizontalRule({ size = '100px' }) {
  return (
    <div style={{ width: size }}>
      {/* Line-drawing stuff here */}
    </div>
  );
}

<HorizontalRule size="250px" /> // Will be "250px"
<HorizontalRule />              // Will be "100px"
```

> Nullish Coalescing operator
>
> Another option for setting fallback values is the [nullish coalescing operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing):
>
> ```jsx
> function FriendlyGreeting({ name }) {
>   return (
>     <p>
>       Hey {name ?? 'there'}!
>     </p>
>   );
> }
> ```
>
> If you haven't seen this curious fella, it's very similar to `||`, but it only guards against *nullish* values (`null` and `undefined`). It means we don't have to worry about “surprising” falsy values like `0`.
>
> For React props, a parameter default often makes the contract easier to scan because all fallback values are defined in one place. Use `??` when the fallback belongs at a specific expression instead.

> “defaultProps” property
>
> In older versions of React, we had an explicit `defaultProps` property we could apply to components. Frustratingly, if you google “React default props”, you'll discover outdated resources teaching this antiquated method.
>
> Rest assured, you don't need to use `defaultProps` anymore! The recommended approach is to use the destructuring assignment shown in this lesson.
