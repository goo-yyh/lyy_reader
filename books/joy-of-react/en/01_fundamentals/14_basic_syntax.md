# Basic Syntax

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.02-basic-syntax

Alright, enough high-level ideas. Let's look at some code!

In React, components are defined as JavaScript functions. They can also be defined using the `class` keyword, though this is considered a legacy alternative that isn't recommended in modern React applications.

Typically, React components return one or more React elements.

This component, `FriendlyGreeting`, creates a React element that describes a paragraph, with some built-in styles. For simplicity, we're using inline styles here; we'll talk more about React's rich styling ecosystem [in an upcoming lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09-styling).

We render a component the same way we render an HTML tag. Instead of rendering a `<div>` or an `<h1>`, we render a `<FriendlyGreeting>`.

> Arrow functions vs traditional functions
>
> Modern JavaScript supports two different syntaxes for writing functions. In addition to the traditional way, using the `function` keyword, you can also use “arrow functions”. If you're not familiar with arrow functions, check out the JavaScript primer lesson [“Arrow Functions” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions).
>
> Which sort of function should we use when defining React components? The short answer: it doesn't matter. They both work exactly the same way.
>

>
> For contrast, here's our React component written using an arrow function instead:
>
> ```jsx
> const FriendlyGreeting = () => (
>   <p
>     style={{
>       fontSize: '1.25rem',
>       textAlign: 'center',
>       color: 'sienna',
>     }}
>   >
>     Greetings, weary traveller!
>   </p>
> );
> ```
>
> There are some functional limitations when it comes to arrow functions, like not having their own *this* value, and not being constructor-friendly. But when it comes to React components, none of these limitations are relevant. Arrow functions work just as well as traditional functions.
>
> Personally, I prefer to use traditional functions for my React components, and it seems to be a bit more common. But it honestly doesn't make any real difference.

## The big component rule

There aren't a ton of rules when it comes to creating components, but there's an iron-clad one: React components need to start with a *Capital Letter*. This is how the JSX compiler can tell whether we're trying to render a built-in HTML tag, or a custom React component.

For example, here are two JSX elements:

```jsx
const heading = <h1>Hello!</h1>
const greeting = <FriendlyGreeting />
```

…And here are those same elements, compiled into JavaScript:

```js
const heading = React.createElement('h1', null, 'Hello!');
const greeting = React.createElement(FriendlyGreeting, null);
```

**A React element is a description of a thing we want to create.** In some cases, we want to create a DOM node, like an `<h1>` or a `<p>`. In other cases, we want to create a *component instance*.

The first argument that we pass to `React.createElement` is the “type” of the thing we want to create. For the first element, it's a string (`"h1"`). For the second element, it's a *function!* It's `FriendlyGreeting`, and not `"FriendlyGreeting"`.

The convention is to use PascalCase? for all React component names, though technically it's only the first letter that truly matters. We *could* name it `Friendlygreeting`, but it's much more conventional to go with `Friendly**G**reeting`.

> Why is it based on the character casing?
>
> At first glance, this whole rule feels a bit unnecessary. Surely, React can tell whether we're trying to render an HTML tag or a component?? There are only so many built-in HTML tags, right?
>
> Sadly, things aren't quite as straightforward as they seem…
>

>
> Let's pretend the “Capital Letter” rule didn't exist, and that we have the following JSX snippet:
>
> ```jsx
> const element = <button />;
> ```
>
> Should this compile to the built-in `<button>` HTML tag? Or, has the user created a *component* called `button`? Plenty of component libraries have a “button” component, after all!
>
> Well, maybe we could have a new rule: **Components can't share names with HTML tags.** React would have a big list of all built-in HTML tags, and they'd be considered “reserved words”.
>
> That sounds alright, except for the fact that every now and then, we get a new HTML tag! The list of HTML tags isn't set in stone. Think about how many React applications would break if the W3C? decides next year to create a new `<carousel>` tag!
>
> Ultimately, I think using the character case makes a lot of sense. It gives us a way to quickly identify whether a particular element is a built-in HTML tag or a custom component. I certainly don't have any better ideas!
