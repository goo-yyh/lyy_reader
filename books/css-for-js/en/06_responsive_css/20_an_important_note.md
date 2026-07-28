# An Important Note

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18.02-important-note

These lessons about container queries were part of a recent update to this course. Most of the lessons in this course was created earlier, before container queries were as well-supported as they are today.

This means you may encounter situations in exercises/workshops ahead where container queries would make things a lot simpler, but I don’t use them in my solution. Please keep in mind that this wasn’t a tool in my toolbox when I created the solutions.

If you’re not sure whether an exercise solution would be improved with container queries, I’d encourage you to give it a shot! You can share your solution in Discord and I’ll be glad to let you know whether I think it’s an improvement or not.

## Container queries and styled-components

styled-components does support container queries as of the most recent version, v6.0. I recently updated this course platform to use this version, so you can use container queries in any React playgrounds.

Like with media queries, we nest the `@container` rule within the styled-component styles. Here’s what it looks like:
