# Application Structure

Client-rendered React applications often share a simple structure: an entry module creates the React root, while application components live in separate modules. Framework-based projects may provide the entry point and organize the tree around routes or layouts instead.

Let's break down the main responsibilities.

## Index

An entry file such as `main.jsx` or `index.js` is typically the first application module executed in a client-rendered project. It creates a root and tells React which component tree to render into a DOM container.

Most single-page applications call `createRoot(...).render(...)` in one place. Multiple roots are possible, especially when React is added incrementally to an existing page. Frameworks that server-render React may call `hydrateRoot` internally instead.

It's common to do "setup" tasks in this file as well. For example, this file is a good place to import global CSS files, or set up any error-logging services.

Because `index.js` is more of a setup file than an active part of the application, we don't typically want to render a bunch of JSX here. It would be weird to include headers and buttons and footers here; that stuff happens *in* the app, and we're still *setting up* the app here.

Aside from top-level providers, this file generally renders a single root component such as `<App />`.

## App

It's common for our projects to have a component called `App`, short for “Application”.

In a small single-page application, this is the “home base” component and an ancestor of the rest of the UI. Route-based frameworks may use a root layout or route component for the same role.

This component will sometimes manage "core" layout stuff, like headers and footers. In smaller applications, like the "hello world" one shown here, we're rendering additional UI in this component, though we tend not to see as much of that as the application grows in size.

If you're using a routing solution like React Router, our top-level routes are often included in this file.

Every project is different, and there are no hard rules for how to structure this component. The important thing is that `App` should show developers how the application is structured. It's a home base for developers to check, to get acquainted with how things work.

## Modules

We generally use the ES module system to split our application into multiple files.

If you're not familiar with this `import`/`export` syntax, you can learn more about it in the [“JavaScript Modules” lesson 👀](../12_javascript_primer/09_javascript_modules.md) from the JavaScript Primer reference module.

## Omitted setup in examples

Short examples often show only the component being discussed:

```jsx
import FancyButton from './FancyButton';

function App() {
  return (
    <FancyButton>
      Click me!
    </FancyButton>
  );
}

export default App;
```

When the entry file is omitted, assume that it creates a root and renders the shown `App` component. Examples may also rely on a small stylesheet that is not repeated in every listing.
