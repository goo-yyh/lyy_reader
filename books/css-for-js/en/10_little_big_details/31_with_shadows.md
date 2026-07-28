# With Shadows

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.03-with-shadows

Here's something a bit curious: why isn't there a shadow visible on this element?

The reason is that *filters are applied before clip-path*. There's an order of operations here, and it means that the shadow is being clipped out.

We can solve this by moving the drop-shadow to the parent element:

We need to use `filter: drop-shadow` because `box-shadow` won't contour the clipped shape, it'll add the shadow to the rectangular box-model container.

This is a fairly common gotcha, but fortunately, the workaround isn't too much trouble!
