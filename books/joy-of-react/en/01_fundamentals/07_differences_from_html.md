# Differences from HTML

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.02-differences-from-HTML

JSX looks like HTML, but there are some fundamental differences. In this lesson, we'll dig into those differences.

**Note: Please don't feel like you have to memorize all these rules right now!** Fortunately, React is pretty good about guiding us in the right direction when we make these mistakes. If you keep an eye on the developer console, you don't need to memorize these rules.

> Test your knowledge!
>
> Think you've already got a pretty good understanding on the differences between HTML and JSX?
>
> You can [jump to the next lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.03-fix-the-converter), which is a mini-game that tests your knowledge on this subject. If you ace the game, you can skip this lesson!
>
> - Fix the Converter

## Reserved words

JavaScript has a [couple dozen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#reserved_words) "reserved words". Reserved words are keywords with built-in functionality. Because they do something already, we can't use them in our JSX.

For example:

```jsx
const while = 10;
```

If we run this code, we'll get a syntax error, because `while` is a reserved word. It's used for “while loops” like this:

```js
let count = 5;

while (count > 0) {
  console.log('Countdown:', count);
  count -= 1;
}
```

Because JSX gets transformed into JS, we can't use any reserved words in our JSX. And this is a problem, because HTML attributes sometimes overlap with JavaScript reserved words.

Consider this JSX:

```jsx
const element = (
  <div>
    <label for="name">
      Name:
    </label>
    <input
      id="name"
      class="fun-input"
    />
  </div>
);
```

If we compile this into JavaScript, we'll discover that we're using two reserved words:

- for
- class

To work around this conflict, React uses slight variations on these two terms:

```jsx
const element = (
  <div>
    <label htmlFor="name">
      Name:
    </label>
    <input
      id="name"
      className="fun-input"
    />
  </div>
);
```

Specifically:

- for
  
  is changed to
  
  htmlFor
- class
  
  is changed to
  
  className

It's a bummer that we need to do this mental conversion, but it doesn't take too long to adjust!

> It seems to work, though…
>
> If you actually try and use `for` and `class` in your JSX, you'll get a friendly warning from the React framework, but you won't get any errors. In fact, everything seems to work just fine!
>
> The truth is that in this specific situation, there isn't any conflict with reserved words. But in other situations, you can run into big problems. To stay safe, you should never use `for` or `class` in your JSX.
>

>
> To be a bit more specific: `for` and `class` work fine when we use them on *native* HTML elements, but we run into problems if we try and use them on custom components.
>
> You can see an example of the resulting syntax error [in this CodeSandbox](https://codesandbox.io/s/class-and-for-9ul99?file=/src/App.js).
>
> We haven't talked about custom components or props yet, so please don't worry if you don't understand what's happening here. If you're really curious about why `for` and `class` can cause problems, bookmark this lesson and come back once you've finished the module. It should hopefully make much more sense by then!

## Self-closing tags

HTML is a pretty loosey-goosey language. For example, this is perfectly valid HTML:

```html
<div>
  <p>This paragraph is opened… but never closed.
  <p>We're omitting the closing tags!
</div>
```

Paragraph tags can't be nested. The browser is smart enough to figure out that the first paragraph must end before the second paragraph starts, and it will automatically insert the `</p>` for you, similar to how the JavaScript engine can insert missing semi-colons for you.

JSX is a bit of a wet blanket. We absolutely need to close every tag we open:

```jsx
const element = (
  <div>
    <p>These paragraphs are valid.</p>
    <p>They include the closing tags.</p>
  </div>
);
```

In HTML5, certain elements don't have closing tags. For example, the `img` tag can't have children, and so it doesn't need to be closed:

```html
<img
  alt="A friendly kitten"
  src="/images/kitten.jpg"
>
```

Our JSX compiler won't like this one bit. We need to explicitly close this tag. We can do this with a "self-closing" tag:

```jsx
const element = (
  <img
    alt="A friendly kitten"
    src="/images/kitten.jpg"
  />
);
```

(This self-closing syntax, `<img />`, comes from earlier versions of HTML. It isn't necessary in modern HTML, but it's still valid, and many developers continue to use it out of habit.)

## Case-sensitive tags

HTML is a case-insensitive language. In fact, it was common many years ago for HTML to be written in all-uppercase:

```html
<MAIN>
  <HEADER>
    <H1>Hello World!</H1>
  </HEADER>
  <P>
    This HTML is so loud!
  </P>
</MAIN>
```

JSX, by contrast, is case-sensitive. Our tags must all be lowercase:

```jsx
const element = (
  <main>
    <header>
      <h1>Hello World!</h1>
    </header>
    <p>
      This HTML is so loud!
    </p>
  </main>
);
```

This restriction might seem arbitrary, but there's a very good reason for it: the JSX compiler uses the tag's case to tell whether it's a "primitive" (part of the DOM) or a custom component. We'll learn more about this when we [learn about components](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03-components).

## Case-sensitive attributes

In JSX, our attributes need to be “camelCase”?.

For example, this is valid HTML:

```html
<video
  src="[video omitted]"
  autoplay="true"
>
```

In JSX, we need to capitalize the “p” in “autoplay”, since “auto” and “play” are distinct words:

```jsx
const element = (
  <video
    src="[video omitted]"
    autoPlay={true}
    //  ^ Capital “P”
  />
);
```

(I've also switched to use an expression slot, `{true}`, instead of keeping it as a string. This is slightly more idiomatic in React, although both options will work.)

It can be hard to tell whether an attribute contains multiple words or not, especially if English isn't your first language! Fortunately, you'll get a helpful warning in the developer tools if you make a mistake.

```html
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = (
  <video
    src="[video omitted]"
    autoplay={true}
  />
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

Other properties that need to be "camelCased" include:

- onclick
  
  →
  
  onClick
- tabindex
  
  →
  
  tabIndex
- stroke-dasharray
  
  →
  
  strokeDasharray
  
  (this one is specific for SVGs)

> Data and ARIA attributes keep their dashes
>
> There are two exceptions to the "camelCasing" of attributes: data attributes and ARIA attributes.
>
> For example, this is valid JSX:
>
> ```jsx
> const element = (
>   <button
>     data-test-id="close-dialog-button"
>     aria-label="Close dialog"
>   >
>     <img alt="" src="/icons/x.svg" />
>   </button>
> );
> ```
>
> Data attributes aren't used *that* often in React, but they can be helpful for labelling elements for automated testing. ARIA attributes are used by assistive technologies like screen readers to improve the accessibility of our applications.

## Inline styles

In HTML, the `style` attribute allows us to apply some styles inline, to a specified element:

```html
<h1 style="font-size: 2rem;">
  Hello World!
</h1>
```

In JSX, `style` instead takes an object:

```jsx
const element = (
  <h1 style={{ fontSize: '2rem' }}>
    Hello World!
  </h1>
);
```

> Double squiggly brackets??
>
> It might seem weird that we need two sets of squiggly brackets. Why can't we write it like this?
>
> ```jsx
> const element = (
>   <h1 style={ fontSize: '2rem' }>
>     Hello World!
>   </h1>
> );
> ```
>

>
> You'll recall from [the last lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.01-expression-slots) that we use squiggly brackets to inject JavaScript expressions into our JSX. For example, we can use squiggly brackets like this:
>
> ```jsx
> const avatarSrc = '/images/avatar.png';
>
> const element = (
>   <img
>     alt="user avatar"
>     src={avatarSrc}
>   />
> );
> ```
>
> Well, for `style`, we want to pass an object containing the CSS properties we want to set, and their values:
>
> ```jsx
> const customStyles = {
>   fontSize: '2rem',
>   fontWeight: 'bold',
> };
>
> const element = (
>   <h1 style={customStyles}>
>     Hello World!
>   </h1>
> );
> ```
>
> Rather than create a variable to hold these styles, we'll often pop the object itself right into the JSX expression slot:
>
> ```jsx
> const element = (
>   <h1 style={{
>     fontSize: '2rem',
>     fontWeight: 'bold',
>   }}>
>     Hello World!
>   </h1>
> );
> ```
>
> We need two sets of squiggly brackets:
>
> 1. The outer set creates an "expression slot" in the JSX, to hold a JavaScript expression
> 2. The inner set creates a JavaScript object, which holds our CSS declarations

All CSS properties are written in “camelCase”. Every dash is replaced by capitalizing the subsequent word:

- background-position
  
  becomes
  
  backgroundPosition
- border-bottom-color
  
  becomes
  
  borderBottomColor

For vendor prefixes like `-webkit-font-smoothing`, we capitalize the first letter as well: `**W**ebkitFontSmoothing`.

Also, React will automatically apply the `px` suffix for certain CSS properties. For example:

```jsx
<div
  style={{
    width: 200, // Equivalent to `width: 200px`
    paddingTop: 8, // Equivalent to `padding-top: 8px`
  }}
>
```

Watch out for properties that take a unitless value by default, like `flex` or `lineHeight`.

For example, this code will produce lines that are *twenty times taller* than default, not lines that are 20px tall:

```jsx
<p
  style={{
    lineHeight: 20, // Equivalent to `line-height: 20`
  }}
>
```

While it's a common convention in React to use unitless values where possible, you can absolutely use full units if you prefer!

```jsx
<p
  style={{
    width: '200px',
    paddingTop: '8px',
  }}
>
```

> Are inline styles bad?
>
> You might have heard that inline styles shouldn't be used. They're an escape hatch, like `!important`, and should only be used as a last resort in specialized circumstances.
>
> Personally, I agree that we shouldn't use inline styles as our *primary* method of styling, but I think there are lots of cases where inline styles are the way to go. This is *especially* true with modern CSS and CSS variables.
>
> While it's not really a focus of this course, we'll see some examples that showcase how CSS variables can be used with React, to tremendous effect.
