# Selectors

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04-selectors

CSS comes with an incredibly rich set of selectors, and those selectors can be mixed and matched in interesting ways.

The most straightforward selectors target a specific tag or class:

```css
/* Turn all links red! */
a {
  color: red;
}

/*
  Remove the underline from all elements that
  have been given a class of `navigation-link`
*/
.navigation-link {
  text-decoration: none;
}
```

Within the modern JS ecosystem, however, we often rely on tooling to generate these selectors for us (we'll cover this in more depth in [Module 3](https://courses.joshwcomeau.com/css-for-js/03-components)). For this reason, we won't focus *too* much on them in this course.

There are, however, many nifty selectors that come in handy even with modern tooling. In the lessons that follow, we'll cover a few common ones.
