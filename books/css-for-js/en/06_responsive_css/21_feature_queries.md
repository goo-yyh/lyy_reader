# Feature Queries

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/19-feature-queries

In this module, we’ve learned how we can use media and container queries to apply CSS conditionally based on things like the window width. Sometimes, though, we want to apply CSS conditionally based on the *browser support* of a CSS feature.

For example, suppose we wanted to apply a background color to an element, but *only* if the user’s browser supports container queries.

Here’s how we’d do that:

The `@supports` at-rule creates a new **feature query**. It works quite a bit like media queries, but instead of using a narrow set of media features like `min-width`, we can pass *any CSS declaration*. If that CSS declaration is recognized by the browser, the CSS within will be applied. Otherwise, it will have no effect:

This is really useful because it gives us a *ton* of control over the fallback experience when we use modern CSS features. Without feature queries, we can provide fallback values for individual properties, but we can’t control *other* properties based on that support.

For example, if we want to set a background color using a modern color format like LCH, we can duplicate the `background-color` property:

```css
.thing {
  /* Fallback color for older browsers: */
  background-color: hsl(0deg 100% 50%);

  /* More-vibrant color for newer browsers: */
  background-color: oklch(0.65 0.3 30);
}
```

On older browsers, `oklch()` won’t exist, and so that second declaration will be considered invalid and will be completely ignored. On *newer* browsers, that second declaration will overwrite the first `hsl()` declaration.

This works great in basic cases like this, but it doesn’t provide a way to “group” other styles based on support. With feature queries, we can do stuff like this:

```css
/* Use Flexbox on older browsers */
.wrapper {
  display: flex;
  align-content: flex-start;
}

/* Use CSS Grid on newer browsers */
@supports (display: grid) {
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-content: start;
  }
}
```

If the user’s browser supports CSS Grid, we want to apply grid-specific properties like `grid-template-columns`, and we *also* want to change shared properties like `align-content`. We can group all of our grid-based styles within a feature query, to make sure we can produce the best experience in both cases.

The examples we’ve seen in this lesson are a bit contrived, but we’ll see some real-world examples later in the course when we learn about `aspect-ratio`, `:has`, and subgrid.

> What if `@supports` isn't supported?
>
> Feature queries are not new; they’ve been in all major browsers since 2015. As I write this in December 2025, support is sitting around [99.5% of tracked browsers on caniuse](https://caniuse.com/css-featurequeries).*
>
> That said, it’s an interesting question: what happens if someone visits the site using a super old browser? What will happen with our feature query?
>
> Well, let’s think about this. Suppose we have the following code:
>
> ```css
> .wrapper {
>   display: flex;
>   align-content: flex-start;
> }
>
> @supports (display: grid) {
>   .wrapper {
>     display: grid;
>     grid-template-columns: 1fr 1fr;
>     align-content: start;
>   }
> }
> ```
>
> **If the browser doesn’t support feature queries, that entire second chunk of CSS will be considered invalid.** Everything inside that `@supports` block will be ignored. Only that first rule will be applied.
>
> This is exactly what we want! At this point, feature queries have been around for longer than most of the CSS features we’d want to test for, so if the browser doesn’t support feature queries, it almost certainly won’t support whatever CSS we’re testing for. So, we *want* all of this stuff to be ignored.
>
> For more information, check out this [awesome article by Jen Simmons about feature queries](https://hacks.mozilla.org/2016/08/using-feature-queries-in-css/).
