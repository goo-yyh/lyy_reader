# The Cascade

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/02-the-cascade

Consider the following bit of CSS and HTML:

```html
<style>
  p {
    font-weight: bold;
    color: hsl(0deg 0% 10%);
  }

  .introduction {
    color: violet;
  }
</style>

<p class="introduction">
  Hello world
</p>
```

We've created two rules, one targeting a tag (`p`), another targeting a class (`introduction`). Then, we've created an HTML element that matches them both.

You may already know what happens here: we wind up with a bold, violet paragraph. It plucks the `font-weight` declaration from the `p` tag, and the `color` declaration from the `.introduction` class.

This example shows the browser's *cascade algorithm* at work.

When the browser needs to display our introduction paragraph on the screen, it first needs to figure out which declarations apply to it. And before it can do that, it needs to collect a set of matching rules. Once it has a list of applicable rules, it works out any conflicts. I imagine this as a sort of deathmatch: if multiple selectors each apply the same property, it pits them against each other. Two fighters enter, but only one emerges.

That's the main idea. The browser will take a set of applicable style rules, and whittle it down to a list of specific declarations that are applicable.

How does it determine which rules win each battle? It depends on the *specificity* of the selector.

The CSS language includes many different selectors, and each selector has a relative power. For example, classes are "more specific" than tags, so if there is a conflict between a class and a tag, the class wins. IDs, however, are more specific than classes.

## Similarities with JS merging

Here's a fun thought experiment: how might we implement the cascade in JavaScript?

It turns out, JS has the perfect tool for the job: **[spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax).**

In principle, the cascade algorithm works something like this:

```js
const appliedStyles = {
  ...inheritedStyles,
  ...tagStyles,
  ...classStyles,
  ...idStyles,
  ...inlineStyles,
  ...importantStyles
};
```

In our earlier example, we saw this CSS snippet:

```css
p {
  font-weight: bold;
  color: hsl(0deg 0% 10%);
}

.introduction {
  color: violet;
}
```

This could be written in JavaScript as:

```js
const tagStyles = {
  fontWeight: 'bold',
  color: 'hsl(0deg 0% 10%)',
};
const classStyles = {
  color: 'violet',
};

const appliedStyles = {
  ...tagStyles,
  ...classStyles,
};
```

The order that they're merged in is determined by *specificity*; class styles are more specific than tag styles, so they're merged in later. This way, they overwrite any conflicting styles. All non-conflicting styles are kept.

> Relevance in modern application development
>
> CSS specificity gets pretty tricky pretty quickly when you dive below the surface. For example, if both of the following selectors match a button, which one has higher specificity?
>
> - .form > button#submit
> - #about-page button:last-of-type
>
>   ?
>
> You can calculate it by adding up the tags, classes, and IDs, but honestly, **I don't think you need to know this stuff anymore.**
>

>
> This is a *controversial opinion*, but if you work with a component-based framework like React, you shouldn't ever have selectors like this.
>
> With the methodology we'll use in this course, styles are tied to components. We won't have gargantuan selectors reaching across an application. All of our styles will be colocated in one place, and *components* will be the mechanism of reuse, not classes.
>
> I worked at [Khan Academy](https://www.khanacademy.org/), which was the first major non-Facebook application to use React. The codebase has been worked on by dozens and dozens of engineers since 2013! It's an *enormous*, complicated codebase. By far the most complex codebase I've worked on.
>
> I mention it because it uses a component-based styling solution, and specificity issues **never came up.** Trust me when I say that if you follow the guidelines in this course, specificity wars will not be a problem for you.
>
> Because of that, this course will spend much less time on the cascade than most other resources. Instead, we'll learn how to effectively use modern tooling and methodologies to solve problems for us.
>
> We'll dig much deeper into this topic in [Module 3](https://courses.joshwcomeau.com/css-for-js/03-components).
>
> If you do wish to go deeper into the cascade, I highly recommend this [lovely interactive article by Amelia Wattenberger](https://2019.wattenberger.com/blog/css-cascade).
