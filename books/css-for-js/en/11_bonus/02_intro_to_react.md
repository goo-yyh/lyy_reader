# Intro to React

Source: https://courses.joshwcomeau.com/css-for-js/bonus/02-intro-to-react

> Video skipped.

Play with the final code from this video on CodeSandbox:[codesandbox.io/s/intro-to-react-pqdof](https://codesandbox.io/s/intro-to-react-pqdof)

This video covers:

- Why it's important to learn a
  
  little bit
  
  of React, even if you're not interested in becoming a React developer.
- How JSX differs from HTML
- How to set inline styles in JSX
- Why components are so great
- Creating custom components
- Adapting components to data with props

## The children prop

I forgot to mention something pretty significant in the video: the `children` prop.

Let's say we're building an `IconButton` component. It renders a button with an icon in it:

Go home

Here's one way we could structure this component:

```jsx
function IconButton({ icon, contents }) {
  return (
    <button className="IconButton">
      <Icon icon={icon} />
      {contents}
    </button>
  );
}

// We would render it like this:
<IconButton
  icon="home"
  contents="Go home"
/>
```

Our component takes two props, `icon` and `contents`. These are the two things that are variable, from one instance to the next.

But when we think about HTML, though, that's not actually how we would do it! The "content" is usually placed between the open tag and the close tag.

Here's another way we can write it:

```jsx
function IconButton({ icon, children }) {
  return (
    <button className="IconButton">
      <Icon icon={icon} />
      {children}
    </button>
  );
}

// We would render it like this:
<IconButton icon="home">
  Go home
</IconButton>
```

This is syntactic sugar?: React is forwarding anything we pass between the tags to the `children` prop, to mimic HTML.

## Additional resources

- I have another course,
  
  The Joy of React
  
  ! It's intended to be a beginner-friendly way to learn React, and to become comfortable building web applications with it.
- the
  
  official documentation
  
  was updated in 2023, and is an incredibly useful resource.
- Ali Spittel's
  
  “The Beginner's Guide to React” (2020 version)
  
  is a much more thorough introduction to React, and the best free resource I've found!
- FreeCodeCamp has a free
  
  React Beginner's Handbook
  
  , written by Flavio Copes.

> Making sense of JSX
>
> Let's face it: Having fake-HTML inside our JS is a weird thing, and it feels absolutely mystical at first.
>
> *You don't need to understand how this works in order to work through the materials in this course* (or even to become a proficient React developer!). That said, I know that it can be a puzzling enigma, and some developers will want to understand how it works in order to feel comfortable using it.
>

>
> The first thing to understand is that the JS files we write aren't immediately executed in the browser. First, they have to be *transpiled*.
>
> This is a process similar to how other programming languages are compiled. Instead of compiling a C program to machine code, we compile a `jsx` file to `js`.
>
> Here's the before/after of that process:
>
> ```jsx
> // Before
> ReactDOM.render(
>   <div className="wrapper">
>     Hello world!
>   </div>,
>   document.querySelector('#root')
> );
>
> // After
> ReactDOM.render(
>   React.createElement(
>     'div',
>     { className: 'wrapper' },
>     'Hello world!'
>   ),
>   document.querySelector('#root')
> )
> ```
>
> Every HTML element in JSX is turned into a `React.createElement` function call.
>
> This function creates a component instance, and passes that information along to the `ReactDOM.render` call. It's that `render` call that gathers all the information about our components, and creates the *real* HTML nodes and inserts them into the document.
>
> Ultimately, JSX is syntactic sugar?. It's possible to use React without using JSX, but it's way messier and harder to read. I'd estimate that 99%+ of React developers use JSX; once you get over how weird it is, it's a delightful abstraction!
>
> The transpiler that turns JSX into JS is called [*Babel*](https://babeljs.io/). Babel can do many many things, including turning fancy modern JS into "legacy" JS that older browsers like Internet Explorer can understand.
