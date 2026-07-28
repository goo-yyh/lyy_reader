# Hello Flexbox!

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/01-hello-world

![Flexbox cover](../../images/05_flexbox_01_cover.png)

> Video skipped.

To summarize:

- Flexbox is one of many “layout modes” in CSS, like
  
  Flow layout
  
  or
  
  Positioned layout
  
  .
- Flexbox is most handy when we have a set of things, and we want to control their distribution along a
  
  primary axis
  
  , either horizontally or vertically.
- Flexbox is still relevant,
  
  even with CSS Grid reaching wide browser support. It's a different tool for a different job: CSS Grid works best for two-dimensional layouts, while Flexbox offers more flexibility for working with a single dimension.
- When we apply
  
  display: flex
  
  to an element, we toggle the "Flexbox" layout algorithm for the element's
  
  children
  
  . The parent element will still use Flow layout.

> Browser support
>
> In the video, I mention that CSS Grid isn't supported in Internet Explorer, but it turns out, I was mistaken! CSS Grid *is* supported in IE 10 and 11, though it relies on an incomplete, older version of the specification, and so using it can be a challenge. Flexbox works more consistently across all browsers.
