# Rounded Shapes

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.02-round-shapes

The `polygon` function is great for cutting a shape out of straight lines, but what if we want a rounded shape?

`clip-path` supports both a `circle` function and an `ellipse` function:

The syntax looks like this:

```css
.wrapper {
  clip-path: ellipse(
    xRadius yRadius at xPosition yPosition
  )
}
```

This effectively makes it like a super-charged `border-radius`. We can choose exactly which part of the element we want to crop. We can create funky off-center cuts like this:

Like with polygonal clip-paths, we can also animate circular clip-paths! Try focusing or hovering over the image below:

> Path definitions
>
> We can also specify a `path` definition. `path` is beyond the scope of this course, but it allows us to draw complex shapes that leverage straight lines and curves (using arcs and béziers):
>

>
> You can learn more about `path` and the various commands [on MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d#path_commands).
