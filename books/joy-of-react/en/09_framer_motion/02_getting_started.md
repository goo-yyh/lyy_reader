# Getting Started

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/02-framer-motion-basics

Before we get to the dazzling layout animation stuff, I think it'll help if we start with a “Hello World” example. Let's talk about how to slide a DOM node around.

Video Summary

So our goal is to move a yellow ball whenever we click the button:

Here's the setup we're working with:

```jsx
import React from 'react';

function App() {
  const [isEnabled, setIsEnabled] = React.useState(false);

  return (
    <>
      <div className="yellow ball" />
      <button onClick={() => setIsEnabled(!isEnabled)}>
        Toggle
      </button>
    </>
  );
}

export default App;
```

When `isEnabled` is `true`, I want to move the ball down by 60 pixels.

The first step is to import the `motion` utility:

```jsx
import { motion } from 'motion/react';
```

Then, we need to swap out the element we wish to animate with its `motion` counterpart. Instead of rendering a `<div>`, we'll render a `<motion.div>`:

```jsx
<motion.div className="yellow ball" />
```

`motion.div` is a component that wraps around a primitive `<div>`. It does everything a `<div>` can do, and it'll forward along any attributes I set.

`motion` can wrap around any HTML tag. If I render a `<motion.button>`, it'll produce an HTML `<button>`.

> Proxy magic
>
> I thought originally that Motion had this huge index of every valid DOM node, hundreds of nearly-identical component wrappers. It turns out that they're doing something much more clever.
>
> Using proxies (like we saw with Immer!), Motion is able to intercept the property accessor. It then passes the property along to the Motion component, and it uses that as the tag.
>
> So, we never have to worry about whether Motion knows about some brand-new or obscure HTML tag. We can even use it with SVG tags!

Motion wrapper components give us a couple of new super-powers. We can apply an animation with the `animate` prop:

In our case, we want the ball to move up and down based on the `isEnabled` prop, and so we'll structure it like this:

```jsx
<motion.div
  className="example"
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

When `isEnabled` is `false`, the ball moves down by 60px. Specifically, it'll apply a CSS transform, `translateY(60px)`.

By default, Motion uses *spring physics.* This produces much more fluid, life-like animation compared to the Bézier curves we get with CSS transitions. The default animation is quite nice, but it's very springy, which might not be what we want.

We can customize it using the `transition` property. For example, here's how we set it up to use a Bézier curve:

```jsx
<motion.div
  className="example"
  transition={{
    type: 'tween',
    ease: 'easeInOut',
  }}
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

Instead, though, I strongly recommend sticking with spring physics. We can customize the transition using the `stiffness` and `damping` properties:

```jsx
<motion.div
  className="example"
  transition={{
    type: 'spring',
    stiffness: 200,
    damping: 25,
  }}
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

I realize these numbers probably seem totally random; you can start building an intuition for how spring physics work in my blog post, [A Friendly Introduction to Spring Physics](https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/).

But yeah, we're just about done our “Hello World” implementation. There's just one more thing to mention.

When the page first loads, our yellow ball slides down:

This is because the `animate` prop includes an enter animation out-of-the-box. It animates to the initially-specified value.

In many situations, this is actually a good thing, but it won't always be what we want. We can disable this with the `initial` prop:

```jsx
<motion.div
  initial={false}
  className="example"
  transition={{
    type: 'tween',
    ease: 'easeInOut',
  }}
  animate={{
    y: isEnabled ? 0 : 60,
  }}
/>
```

This is the typical flow with Motion! We import our `motion` utility, swap out the DOM node(s) we want to animate for their `motion.x` counterparts, tweak the transition with the `transition` prop, and customize the animation. The `animate` prop is used when we have specific values, or we can use the `layout` prop, which will be discussed shortly.

> Video skipped.

You can start building an intuition for how spring physics work with my blog post, [A Friendly Introduction to Spring Physics](https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/). You can also learn more about the `motion` component in the [Motion docs](https://motion.dev/docs/react-motion-component).

Here's the final code from the video above:

> Breaking the big component rule?
>
> Way back in Module 1, we learned about the [“big component rule”](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.02-basic-syntax): components have to start with a capital letter.
>
> For example, this doesn't work:
>
> ```jsx
> function greeting() {
>   return <p>Hi there!</p>;
> }
>
> root.render(<greeting />);
> ```
>
> When this JSX gets compiled into JavaScript, it thinks `<greeting>` is a native HTML tag. As a result, it'll use a string, not a reference to our component:
>
> ```js
> root.render(React.createElement('greeting'));
> ```
>
> To fix this, our component has to start with a capital letter:
>
> ```jsx
> function Greeting() { ... }
>
> root.render(<Greeting />);
> // Compiles to:
> // React.createElement(Greeting);
> ```
>
> There we go. Now, `Greeting` is a reference to our function.
>
> But, hmm… The `motion` helper component doesn't have any capital letters! And somehow, it still compiles correctly:
>
> ```jsx
> root.render(<motion.div />);
> // Compiles to:
> // React.createElement(motion.div);
> ```
>
> The reason the “big component rule” exists is so that the compiler can tell whether we want to render a built-in tag like `<button>`, or a custom component like `Button`. **But this rule doesn't apply when our components are properties on an object.**
>
> In HTML, tags aren't allowed to have periods in them. `<motion.div>` is not valid HTML syntax. And so the compiler doesn't *need* to rely on the capitalization; it knows right away that this has to be a component.

> Motion + styled-components
>
> If you've used styled-components before, this API should look pretty familiar. We use helpers like `styled.div` or `styled.h1` to create mini React components with baked-in styles.
>
> You might be wondering, how do we use these two tools together?
>
> We can solve this problem using *composition:*
>
> ```jsx
> const RedButton = styled(motion.button)`
>   color: red;
> `;
> ```
>
> `RedButton` will still render a `motion.button`, along with any styles declared.
>
> In some cases, you may want to render a Motion component selectively, based on some prop. We can do that using the `as` prop:
>
> ```jsx
> function Button({ isAnimated, ...delegated }) {
>   return (
>     <RedButton
>       {...delegated}
>       as={isAnimated ? motion.button : 'button'}
>     >
>     </RedButton>
>   )
> }
>
> const RedButton = styled.button`
>   color: red;
> `;
> ```
>
> If the `isAnimated` prop is truthy, `RedButton` will use a `motion.button` as the component to style. Otherwise, it’ll produce a plain `<button>`.
