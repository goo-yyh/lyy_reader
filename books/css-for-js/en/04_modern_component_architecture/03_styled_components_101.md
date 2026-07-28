# styled-components 101

Source: https://courses.joshwcomeau.com/css-for-js/03-components/03-styled-components-101

Shortly, we'll run through some exercises to help us get comfortable writing CSS in this way. First, though, I wanted to dig into some of the ideas we covered in the introduction, and explore a couple more concepts.

Here's a “Hello World” example:

```jsx
const Button = styled.button`
  font-size: 2rem;
`;
```

This library uses an obscure JavaScript feature called [tagged template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates). `styled.button` is a function, and it gets passed a template string as an argument. This is syntactic sugar?, and we'll see in a bit why it's so useful.

styled-components *also* uses a Sass-like preprocessor behind the scenes called [stylis](https://stylis.js.org/). It automatically adds vendor prefixes for maximum browser compatibility. It also allows us to use the ampersand character (`&`) to reference the soon-to-be-created class, like so:

```jsx
const Button = styled.button`
  display: flex;

  &:hover {
    color: red;
  }
`;
```

Here's the CSS that will be produced:

```css
.abc123 {
  display: flex;
}

/* Plucks out the `hover` pseudo-class:  */
.abc123:hover {
  color: red;
}
```

Note that *component names don't have to be globally unique* — pretty much every React component I write has a `Wrapper` styled component in it. When styled-components generates the class, it picks a unique hash every time, even for components with the same name.

The `&` character can be thought of as a placeholder: it will be replaced by a class name, once that class is generated. This allows us to use additional selectors, like `&:hover` or `&:first-of-type`. It allows us to use the full power of CSS even though we aren't *typically* specifying a selector.

> Coming to vanilla CSS!
>
> This handy operator has been available in CSS preprocessors for years, but it's finally been included in the CSS specification under [CSS Nesting](https://www.w3.org/TR/css-nesting-1/).
>
> As of December 2024, browser support is starting to get there. It’s [currently around 91%, according to caniuse](https://caniuse.com/css-nesting). Most CSS tools have built-in support for this operator, so this doesn’t really change anything for us unless we’re using vanilla CSS.

One last thing: the `styled` object has methods for **every HTML tag**. Examples will frequently use `styled.div`, but it's important to point out that there is also `styled.a`, `styled.cite`, `styled.canvas`, `styled.marquee`, and so on. Semantic HTML is really important, and we need to be especially mindful of it when using styled-components!

## A worked example

Let's build a component from scratch using styled-components!

> Video skipped.

In the video, I mention a [CSS Tricks article](https://css-tricks.com/quoting-in-html-quotations-citations-and-blockquotes/) about semantic structure for quotes. It's worth a read if you're interested in refining your semantic-HTML chops!

Here's the source code we wind up with in this video:

> Differences from the video
>
> The videos in this module were filmed using an older version of the playground. In the older version, dependencies like the `styled` helper were automatically injected, and a magical `render()` function was used to render our components.
>
> The modern version of the playground doesn't do anything magical. Instead, the code is structured in a more real-world way. We import the dependencies we use, and wrap up our JSX in an `App` component.
>
> I also haven't yet found a way to support syntax highlighting for CSS written using styled-components. For now, your CSS will be all yellow. Sorry about that! The good news is that this limitation is specific to the course platform; your local code editor should have full syntax highlighting support for styled-components.
>
> If you'd like to see how the full application is structured, you can hit the button to view all of the code in CodeSandbox.

> One or two colons?
>
> In the video, I mention that I use a single colon with pseudo-elements, like `&:before`, even though the “proper” syntax is to use two (`&::before`).
>
> It honestly doesn't make a big difference either way, but I *have* started using two colons for all pseudo-elements. The code above has been updated to reflect this.
>

>
> Here's why: I realized that not *all* pseudo-elements support the single-colon variant; for example, `::placeholder` ([seen in Module 0](https://courses.joshwcomeau.com/css-for-js/00-recap/04-selectors)) requires two colons to be valid.
>
> If all pseudo-selectors supported one colon, I would happily use it, to keep things simpler. But since that is not the case, it's better to be consistent, and to always use two colons for pseudo-elements.
>
> All of that said, there are many bigger fish to fry than this! So please don't worry too much about it either way.

## CSS prop

styled-components comes with an alternative writing method: the `css` prop:

```jsx
const Title = ({ id, children }) => {
  return (
    <h1
      id={id}
      css={`
        font-size: 2rem;
        font-weight: bold;
    `}
    >
      {children}
    </h1>
  )
};
```

This method is similar in appearance to inline styles, but it's full-fat CSS — the same bag of tricks is available, including using pseudoclasses and media queries, things that aren't possible with inline styles. It's a bit closer to utility-first frameworks like Tailwind.

I personally don't love this style of writing CSS — it bloats the JSX and feels messy to me. But ultimately, it's a subjective, aesthetic choice. We still reap all the same benefits around specificity and scoping. So if you prefer this style, go for it!

[Read more about the `css` prop](https://styled-components.com/docs/api#css-prop) on the styled-components docs.

*Note that the `css` prop requires a Babel plugin, and as such, it won't work in the playgrounds on this course platform.*

## Continue learning

If you're interested in learning more about how styled-components works, I wrote a blog post called [“Demystifying styled-components”](https://www.joshwcomeau.com/react/demystifying-styled-components/).

If you've been using styled-components for a while and still feel like you don't quite understand what it's doing, this post will help you understand the magic, to increase your confidence with the tool.
