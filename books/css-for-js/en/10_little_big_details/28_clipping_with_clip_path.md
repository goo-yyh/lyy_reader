# Clipping With clip-path

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08-clip-path

One of the most underrated CSS properties is `clip-path`. It's *incredible*.

`clip-path` allows us to trim a DOM node into a specific shape. For example, here we can use it to create a triangle:

Like the `transform` property, `clip-path` has no effect on layout. An element with `clip-path` applied will still take up the same amount of space in the DOM.

For a long time, we had to rely on hacky tricks like using transparent borders to create shapes in CSS. These days, it's *way easier* with `clip-path`.

There are several ways to use `clip-path`, but for now we'll focus on the `polygon()` function.

This function relies on a coordinate system. We'll explore that system in this video:

> Video skipped.

**Correction:** When drawing the diagonal hourglass shape, I draw the points in the wrong order, based on how I added the dots 🙈 It should go from left to right to *top* to bottom.

> Clippy
>
> Using the `polygon` function, we can manually come up with the values for simple shapes like triangles or hourglasses. But what if we want something more complex?
>
> A wonderful tool created by Bennett Feely lets us create `clip-path` strings using a dynamic, interactive UI.
>
> [Learn more in the Treasure Trove](https://courses.joshwcomeau.com/css-for-js/treasure-trove/001-clippy)

> Browser support
>
> `clip-path` is supported across [all major browsers](https://caniuse.com/css-clip-path). Like so many nice things, though, it isn't supported in Internet Explorer.
>
> Technically, the property is only partially supported in Chrome and Safari, but all of the stuff in this lesson is supported by all browsers. "Partial support" refers to the fact that we can't reference paths defined in external SVGs, an edge-case we don't need to worry about.
