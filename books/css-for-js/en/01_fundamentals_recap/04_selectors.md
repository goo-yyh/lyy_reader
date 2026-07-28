# Selectors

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

Component libraries and CSS tooling may generate class names, but the browser still matches the resulting selectors using the same CSS rules. Understanding selectors remains essential for debugging, global styles, and relationships between elements.

The following lessons focus on pseudo-classes, pseudo-elements, and combinators that remain useful in any styling architecture.
