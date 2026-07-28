# Icons

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/12-icons

Icons are a super important part of just about every modern application.

When it comes to the web, there are two common ways of implementing them: we can use an "icon font", where each character resolves to an icon instead of a letter, or we can use SVG, where each icon is an inline SVG DOM node.

Of the two, I *much* prefer the SVG approach, for so many reasons:

- SVGs tend to look more crisp and sharp.
- They're easier to position and use (
  
  width
  
  instead of
  
  font-size
  
  makes way more sense!).
- They can be more accessible.
- They can be multi-color.
- They can be tweaked and animated.

In this lesson, we'll learn how to use modern SVG icon packs in JavaScript frameworks.

> What's an SVG?
>
> SVG stands for “Scalable Vector Graphic”. Unlike other image formats like JPEG and PNG, which store binary information about the colors of specific pixels, SVG stores the mathematical instructions for how to draw the shapes within the image.
>
> It's written in XML, which means it looks an awful lot like HTML. Here's a "Hello world" SVG which draws a pink circle:
>

>
> ```svg
> <svg
>   viewBox="0 0 100 100"
>   fill="none"
>   xmlns="http://www.w3.org/2000/svg"
> >
>   <circle cx="50" cy="50" r="40" stroke="black" fill="pink" />
> </svg>
> ```
>
> You can save this into a file called `circle.svg` and use it like any other image format (for example, `<img src="/circle.svg" />`). But you can also copy/paste the code directly into your HTML. This is known as "inline SVG":
>
> ```html
> <html>
> <body>
>   <h1>Hello World</h1>
>   <div class="icon-wrapper">
>     <svg
>       viewBox="0 0 100 100"
>       fill="none"
>       xmlns="http://www.w3.org/2000/svg"
>     >
>       <circle cx="50" cy="50" r="40" stroke="black" fill="pink" />
>     </svg>
>   </div>
> </body>
> </html>
> ```
>
> When we inline our SVGs, we can target individual sub-elements with CSS and JS!
>
> ```css
> /* This will change the circle from pink to green! */
> .icon-wrapper circle {
>   fill: green;
> }
> ```
>
> SVG is an incredible technology, and its presence on the web opens all kinds of fascinating doors. Unfortunately, we won't be exploring them much in this course, though I definitely plan on creating educational materials about SVG in the future!

## Popular icon sets

Unless you have a design team on hand, you'll likely want to use a pre-existing icon set rather than creating one from scratch.

Here are some of my favourites:

- Feather icons
- Phosphor Icons
- icomoon
- Material Design icons

> More information about Feather Icons
>
> I share a bit more information about how I use Feather Icons over in the Treasure Trove:
>
> - Feather Icons

## Using icons

When you visit the homepage for an icon pack, you're given the option to download individual SVG files for each icon.

If you use React, you'll also need to convert each of the SVG files to JSX, so that they can be used as React components. There are [online tools that can help with this](https://svg2jsx.com/), but if you have dozens or hundreds of icons, it winds up being quite a bit of work.

Fortunately, there are packages that can help us out!

In React, for example, Feather's creator has created an NPM package, `react-feather`. Feather icons can be imported and rendered:

```jsx
import React from 'react';
import { HelpCircle } from 'react-feather';

function Something() {
  return (
    <div>
      <HelpCircle />
    </div>
  );
}
```

Similar packages exist for [Vue](https://www.npmjs.com/package/vue-feather), [Angular](https://www.npmjs.com/package/angular-feather), and even [Svelte](https://www.npmjs.com/package/svelte-feather-icons).

> Icons and accessibility
>
> It's important to remember that some of our users will use our product with a screen reader instead of a typical display. Screen readers can accurately dictate the text on our page, but they don't know how to deal with our SVG icons.
>
> There are a number of ways we can add additional text information for folks using a screen reader. Here's my favourite:
>
> ```jsx
> <button>
>   <HelpCircle />
>   <span class="visually-hidden">
>     Visit the help center
>   </span>
> </button>
> ```
>
> For more information about the `.visually-hidden` class, check out the [“Hidden Content” lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/18-hidden-content#hiding-from-screens).
>
> If you choose to use an icon font, you have an additional challenge: the icon is mapped to a random character, which can produce garbled output to screen readers. You'll need to add `aria-hidden` to the icon element (as well as provide fallback text, using visually-hidden).

## Spacing issues

For all of the benefits that SVG icons bring, there is one super-common, super-frustrating issue with them.

Take a look at the following example:

```html
import styled from 'styled-components';

import { Home } from 'react-feather';

function Header() {
  return (
    <Button>
      <Home />
    </Button>
  );
}

const Button = styled.button`
  padding: 0;
  border: 2px solid black;
`

export default Header;
```

Our button has no padding, and yet there's a noticeable, asymmetric amount of bottom spacing.

Take a minute to think about this. Can you figure out where this space is coming from?

(Keep scrolling for the answer)

The culprit here is something we saw much earlier, in a very different context. The problem is that SVG elements have a default value of `display: inline`, and [inline elements have "magic space"](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout#inline-elements-have-magic-space).

Using an icon pack can make this a bit tricky, since we may or may not have access to the underlying SVG element. I like to solve this in CSS, using a descendant selector:

```html
import styled from 'styled-components';

import { Home } from 'react-feather';

function Header() {
  return (
    <Button>
      <Home />
    </Button>
  );
}

const Button = styled.button`
  padding: 0;
  border: 2px solid black;

  & > svg {
    display: block;
  }
`

export default Header;
```

> Isn't this a bad practice?
>
> *In general*, I'm not a fan of nesting when working with a component-driven JavaScript framework.
>
> Nesting makes it harder to understand where styles are coming from; the brilliant thing about solutions like styled-components is that all of an element's styles are colocated in 1 spot*. We can solve so many problems by deftly side-stepping the cascade and tying our styles to the element. When we start messing with descendant selectors, we open the door for all sorts of troubles (eg. specificity wars).
>
> In this situation, though, the SVG is an element created by a third-party component. I make an exception for third-party components.
>
> Here's why it's different: I don't have the ability to write styles within the `Home` component, since it's tucked away inside an NPM package. So instead, my `Header` component “adopts” it. It becomes the single source of styles.
>
> The most important thing is that we don't "compete" with our own styles. When I write a declaration, I shouldn't have to worry about some other style somewhere else in the app that might be overwriting it. With this solution, all of my styles for that `<svg>` HTML element are in 1 place. That's what's important.
