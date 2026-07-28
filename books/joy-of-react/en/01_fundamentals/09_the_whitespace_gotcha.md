# The Whitespace Gotcha

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.04-whitespace

Let's talk about one of the most common "gotchas" with JSX.

Here's a quick example:

Notice how there's no space between the bold text and the number? Instead of `returns: 123`, it's showing as: `returns:123`.

To understand why this happens, let's consider how this JSX compiles to JavaScript:

```js
const element = React.createElement(
  'div',
  {},
  React.createElement(
    'strong',
    {},
    'Days until Santa returns:'
  ),
  daysUntilSantaReturns
);
```

Our `<div>` has two children, the `<strong>` tag and the `daysUntilSantaReturns` variable.

Remember, **JSX doesn't compile to HTML, it compiles to JavaScript.** And when that JavaScript is executed, it's only going to create and append two HTML nodes:

- A
  
  <strong>
  
  tag with some text.
- A text node, for the number
  
  123
  
  .

**So how do we fix it?** The most common solution is to add a single whitespace character, in curly braces:

```jsx
<div>
  <strong>Days until Santa returns:</strong>
  {' '}
  {daysUntilSantaReturns}
</div>
```

Here's how this compiles:

```js
const element = React.createElement(
  'div',
  {},
  React.createElement(
    'strong',
    {},
    'Days until Santa returns:'
  ),
  ' ',
  daysUntilSantaReturns
);
```

I'll admit, when I first learned this trick, I thought it was *really hacky*. I wished that the React team would fix this bug, and make it handle whitespace the same way that HTML does.

I've come to realize, though, that this behavior is actually more of a feature than a bug.

Let's talk about it.

Video Summary

- On the web, whitespace serves two different purposes:
  
  - It creates grammatical space characters between words in sentences
  - It serves as indentation, to improve code readability for developers
- Any tool that processes HTML or JSX will need to figure out how to interpret every single whitespace character. Should it be a space, or is it indentation?
- In HTML, every whitespace character (along with newline characters!) will produce a single visible space. In some cases, this works to our advantage, but in other circumstances, it gets in the way.
- For example, suppose we have 3 images that are meant to be side-by-side (see code playground below). By default, HTML will render them with a single whitespace character between them.
- It also depends on the layout algorithm. In Flexbox, the browser will ignore all whitespace and indentation, just like the JSX compiler.
- The JSX trick of adding
  
  {' '}
  
  , therefore, may not be as hacky as it feels. It's a way of us to signify to the compiler that a whitespace character is meant to be a grammatical space, and isn't indentation.

> Video skipped.

Here's the 3-images playground from the video:

```html
<style>
  img {
    height: 75px;
    border: 1px solid;
  }
</style>

<div>
  <img
    alt=""
    src="https://sandpack-bundler.vercel.app/img/architecture-christian-perner.jpg"
  />
  <img
    alt=""
    src="https://sandpack-bundler.vercel.app/img/architecture-grant-lemons.jpg"
  />
  <img
    alt=""
    src="https://sandpack-bundler.vercel.app/img/architecture-hugo-sousa.jpg"
  />
</div>
```

> Letting Prettier format
>
> Over the past few years, a formatting tool called **Prettier** has taken the JavaScript community by storm.
>
> Prettier is a tool that will automatically format our code for us. It's opinionated, and follows conventions used by the majority of JavaScript developers.
>
> **Here's the good news:** Prettier knows about this whitespace gotcha, and will automatically add the `{' '}` whitespace character for us when it's necessary.
>
> On this course platform, I've integrated Prettier into the code playgrounds. You can trigger it by clicking the icon, or by using the “Save” keyboard shortcut.
>
> Later in this course, we'll learn how to use Prettier in our own projects. You can [check it out now 👀](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/04-prettier) if you're curious!
