# Animations

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.01-animated-clip-path

Even as a static property, `clip-path` is very cool. The fact that it can be animated using `transition` or keyframe animations makes it even cooler!

**Try focusing or hovering over this triangle** to see the effect:

In order for `transition` to work, both `polygon` definitions need to have the same number of points. It works by interpolating each point; in the example above, the first point goes from (0%, 100%) to (0%, 50%), moving straight up by half of the available height.

If you do wish to animate between two elements with a different number of points, you'll need to cheat by adding multiple points in the same spot. For example, here's how to transform a 4-pointed “stop” button into a 3-pointed “play” button:

The end state still has 4 points, but the middle two points are in exactly the same spot, and so it appears to produce a 3-sided shape.

Animated `clip-paths` unlock a ton of interesting options for unique micro-interactions and animations.

> Layer promotion
>
> You may have noticed something a bit curious: we're changing the `clip-path` property, but we've set `will-change: transform`! Why not `will-change: clip-path`?
>
> In Chrome (and possibly other browsers), setting `will-change: transform` will promote the element to its own layer. Curiously, setting `will-change: clip-path` doesn't have the same effect. As a result, a larger surface area needs to be painted on each frame.
>
> In my anecdotal experience, setting `will-change: transform` appears to cut the average paint time from ~20ms to ~0.5ms.
>
> Incidentally, Chrome has signaled that they're [working on implementing hardware acceleration for clip-path](https://developer.chrome.com/blog/hardware-accelerated-animations/).
