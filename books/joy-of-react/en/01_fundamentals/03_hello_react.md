# Hello React

Let's start with a “hello world” React application:

We start with two files: an `index.html` file that includes a barebones HTML document, and an `index.js` file with a minimal React application.

When we run this code, we're left with a paragraph that displays the text “Hello World!”.

**There's a lot to unpack here.** We'll go through it one section at a time. If you're up for it, though, I'd encourage you to spend a couple minutes poking and prodding at this example. See what you can figure out with a bit of sleuthing?!

## 1. Import dependencies

```js
import React from 'react';
import { createRoot } from 'react-dom/client';
```

At the very top of the file, we have two import statements, using the native JavaScript module system. We're importing the core React library from the `react` dependency, as well as a `createRoot` function from `react-dom`.

If you're wondering why there are two separate packages, this is because React itself is “platform agnostic”. We have the core `react` package, and then there are different platform-specific *renderers*:

- react-dom for the web
- react-native for mobile (iOS / Android) or desktop (Windows / macOS) applications
- `@react-three/fiber` for 3D scenes using WebGL and Three.js

Every platform has its own “primitives”, the set of built-in elements we use to create our UI. On the web, the primitives are HTML elements like `<div>` and `<p>` and `<button>`. By contrast, React Native doesn't have divs, it has `Text` and `View` and `Pressable`. And things get even more wild with react-three-fiber, where the primitives are things like lights, geometries, materials, and cameras.

All of these platforms will use the same core React framework, which comes from the `react` package. But when it comes to actually turning all of the business logic into a user interface, we need the correct bindings for our platform.

*This is actually a terrific thing,* because it means that the skills you build learning React can also be used to build mobile applications or 3D interfaces, if that's where your interests or your career takes you!

> What the heck is the “DOM”, anyway?
>
> The DOM is the living, breathing structure that makes up a live website / web application. When we visit a website, the browser turns the static HTML into the DOM.
>
> To use an analogy: HTML is the blueprint for a specific car, and the DOM is the car itself, zipping around the city.
>
> Here's another way to look at it:
>
> - When you right-click and “View source”, you view the HTML, a static document that describes what will be constructed.
> - When you right-click and “Inspect element”, to open the Elements pane, you're interacting with the DOM. You can change attributes and watch the UI update in response.
>
> When we use a tool like React, it works by interacting with the DOM via JavaScript. It'll create, update, and delete DOM elements as required.
>
> In case you're curious, DOM stands for Document Object Model.

## 2. Create a React element

Next up in our mini-application, we have the following code:

```js
const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);
```

`React.createElement` is a function that accepts 3 or more arguments:

1. The type of the element to create.
2. The properties we want this element to have.
3. The element's contents. We can omit this if the element should be empty.

This function returns a React element: an object that describes what should be rendered. Conceptually, its public information looks like this:

```js
{
  type: "p",
  key: null,
  props: {
    id: 'hello',
    children: 'Hello World!',
  }
}
```

This JavaScript object is a *description* of a hypothetical paragraph tag, with an ID of `hello`, containing the text `"Hello World!"`. This information will be used to construct the *actual* paragraph we can see in-browser.

React elements should be treated as opaque and immutable. A logged element may include extra development-only or internal fields, and those details can change between releases. Application code should use JSX or `createElement` to construct elements rather than reading or editing their internal representation.

> DOM hierarchy
>
> The DOM is organized as a tree. Much like a family tree, individual elements can have parents and grand-parents, siblings, and children.
>
> For example, consider this document:
>
> ```html
> <html>
>   <body>
>     <main>
>       <p>
>         <strong>Warning:</strong>
>         objects in mirror are closer than they appear.
>       </p>
>     </main>
>     <footer>
>       © 2022 Acme Inc.
>     </footer>
>   </body>
> </html>
> ```
>
> The `<main>` element:
>
> - Has `<body>` as its parent.
> - Has a single child, the `<p>` element.
> - Has a single sibling, `<footer>`.
>
> This hierarchy is a big part of the web. We reference it in CSS, when writing selectors like this:
>
> ```css
> p:first-child {
>   /*
>     Apply styles to the paragraph if it's the
>     first child within its parent container.
>   */
> }
> ```
>
> **React embraces this model as well.** As we've seen, React elements can specify “children”. We use the same language, because React elements form a hierarchy just like DOM elements do.

## 3. Render the application

We've made it to the last few lines of code:

```js
const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

`document.querySelector` is a helpful function that lets us capture a reference to a pre-existing DOM element. It's the modern version of `document.getElementById`, if you're more familiar with that function.

It works in this case because our `index.html` file includes the following element:

```html
<div id="root"></div>
```

**This element will be our application's container.** When we render our React application, it will create and append new DOM element(s) to this container.

With `react-dom`'s `createRoot` function, we specify that this element should be the root of our application. And, finally, we render the application with `root.render(element)`.

You can think of the `render` function as a machine that converts React elements into DOM nodes. In this case, our React element describes a paragraph tag, with an ID, and some text inside. `render` will turn that description into the following DOM structure:

```html
<p id="hello">
  Hello World!
</p>
```

With that DOM element created, it then adds it to the page at the specified root. In essence, this code takes a JavaScript-based description of some HTML, and uses it to produce real-world DOM nodes.

This is a complicated way to create a static paragraph. The model becomes useful when state changes and React must keep the DOM synchronized with a new element tree.

> Legacy root API
>
> Older React examples may use this API:
>
> ```js
> import ReactDOM from 'react-dom';
>
> ReactDOM.render(
>   element,
>   container
> );
> ```
>
> React 17 and earlier used `ReactDOM.render`. New client-rendered applications should import `createRoot` from `react-dom/client`, create the root once, and call `root.render`.

## Build systems

The example HTML has no hand-written application `<script>` tag:

```html
<html>
<body>
  <div id="root"></div>
</body>
</html>
```

How exactly is our code running, when we don't have a `<script src="/index.js"></script>`?

The thing to know about React is that it's used within a *build system*. The files we work with are inputs to this system.

After a build, the browser receives HTML that references generated JavaScript assets. A simplified production document might look like this:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>React App</title>
    <link rel="stylesheet" href="/assets/index-a1b2c3.css">
    <script type="module" src="/assets/index-d4e5f6.js"></script>
  </head>
  <body>
    <div id="root">
      <p id="hello">Hello World!</p>
    </div>
  </body>
</html>
```

The generated JavaScript bundle contains the application modules and runtime code needed by the browser. Build tools may transform JSX, bundle imports, split code into several files, and add content hashes to filenames for caching. The important point is that an active build process transforms the files we write.

The build step is useful because JSX must be transformed into JavaScript, package imports must be resolved, and production assets can be optimized, split, and hashed for caching. Modern browsers can load native modules directly, so bundling every file into one asset is not a requirement; the tool chooses an output strategy for the application and its deployment target.
