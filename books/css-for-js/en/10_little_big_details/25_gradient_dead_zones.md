# Gradient Dead Zones

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.06-gradient-dead-zone

Have you ever noticed that sometimes, gradients get a bit "grey" in the middle?

Dead zone

This happens because gradients in CSS are essentially like your car's GPS: it will try and take the shortest, most direct route between two colors, using RGB values.

We can approximate this effect by drawing a line on the color wheel:

![Color wheel with a line between both colors](../../images/10_little_big_details_25_01_color_wheel_with_a_line_between_both_colors.svg)

What if, instead, we took the scenic route? If we curve around the color wheel, we'll wind up with a much nicer-looking gradient:

![Color wheel with a line between both colors](../../images/10_little_big_details_25_02_color_wheel_with_a_line_between_both_colors.svg)

Here's the before/after:

By picking saturated midpoint colors, we create a much more vibrant gradient!

How do we come up with appropriate midpoint values? As it happens, I have a blog post all about this! Check it out, if you'd like a deeper dive: [“Make Beautiful Gradients”](https://www.joshwcomeau.com/css/make-beautiful-gradients/).

I've also created a handy tool that will generate gradients for you:

- Gradient Generator

Finally, there's also an entry in the [Treasure Trove](https://courses.joshwcomeau.com/css-for-js/treasure-trove/013-gradient-generator) that digs a bit deeper into the design aspect (coming up with nice gradient colors), and shares some additional tools.
