# Animation Performance

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/08-animation-performance

As JS developers, we focus quite a bit on performance. Which is good! Performance is important.

It's also really important when it comes to our animations. Sluggish animations can ruin an otherwise good user experience.

The tolerances are also *really tight*. In order for our brain to perceive motion as fluid and believable, it needs to run at 60 frames per second: this leaves us with only ~16 milliseconds to update each frame!

If our animation is too computationally expensive, it'll appear janky and choppy. The device just can't keep up, and the framerate drops.

Experience this for yourself by tweaking the "Frames per second" control:

Timeline

FPS

In practice, poor performance will often take the form of *variable* framerates, so this isn't a perfect simulation.

Animation performance is a surprisingly deep and interesting area, well beyond the scope of this course. But let's cover the absolutely-critical, need-to-know bits.

## The pixel pipeline

If we want to update the colors of the pixels on our screen, there's a pipeline of possible steps:

1. Recalculating style
  
  — first, we need to figure out which CSS declarations apply to which elements.
2. Layout
  
  — next, we need to figure out where each element sits on the page.
3. Paint
  
  — once we know where everything is, we can start painting them. This is the process of figuring out which color every pixel should be (“rasterization”), and filling it in.
4. Compositing
  
  — Finally, we can transform previously-painted elements.

> What the heck is “compositing”?
>
> The 4th step in our pixel pipeline is the most confusing. What the heck is it?! And how is it different from painting?
>
> Compositing lets the browser re-use the work done in previous frames.
>
> It was invented to help with scroll performance. In the early days of the web, the entire page had to be repainted *on every frame* when the user scrolled. This was slow and miserable, so the smart folks who work on browsers found a way to skip the paint process, and instead slide the page's content up or down when the user scrolls.
>
> Compositing is lightning-quick because it doesn't have to do many calculations. It's all about transforming the stuff it has already calculated (sliding it around, rotating it, etc).

Different CSS properties will trigger different steps in the pixel pipeline. If we animate an element's `height`, we'll need to recalculate the layout, since an item shrinking might mean that its siblings scoot up to fill the space.

For this reason, it's best to try and avoid animating any properties that affect layout: this is things like `width`, `height`, `padding`, `margin`.

Properties like `background-color` will never affect layout, because there aren't any colors that change an element's position on the page. So it'll be faster than animating a property that does affect layout.

The `transform` property, however, is special: it can animate a property *without even triggering a paint step!* Like with scrolling, it can reuse the work done on previous steps.

There are only two properties that can be animated with compositing alone: `transform` and `opacity`. In Chrome, `filter` can also be composited, and they're [working on supporting more properties](https://developer.chrome.com/blog/hardware-accelerated-animations/), like `clip-path` and `background-color`.

Does that mean that you can only ever animate `transform` and `opacity`? Personally, I think we can be a little bit more flexible than that. Not all repaints / layout-recalculations are created equal! For example, tweaking the height of an absolutely-positioned element tends to be quicker, since there's no chance that it will cause siblings to be shifted.

The best thing you can do is to test your animations on a very low-end device, like the low-end smartphones discussed [in Module 5](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/03-mobile-testing). If you're satisfied with the performance on a low-end device, ship it!

## Hardware Acceleration

Depending on your browser and OS, you may occasionally notice a curious flicker on certain animations:

![A mouse hovers over our 'hello world' button, and it shifts slightly](../../images/09_animations_09_01_a_mouse_hovers_over_our_hello_world_button_and_it_shifts_slightly.gif)

**Pay close attention to the letters.** Notice how they appear to glitch slightly at the start and end of the transition, as if everything was locking into place?

This happens because of a hand-off between the computer's CPU and GPU. Let me explain.

When we animate an element using `transform` and `opacity`, the browser will sometimes try to optimize this animation. Instead of rasterizing the pixels on every frame, it transfers everything to the GPU as a texture. GPUs are very good at doing these kinds of texture-based transformations, and as a result, we get a very slick, very performant animation. This is known as “hardware acceleration”.

Here's the problem: GPUs and CPUs render things *slightly* differently. When the CPU hands it to the GPU, and vice versa, you get a snap of things shifting slightly.

We can fix this problem by adding the following CSS property:

```css
.btn {
  will-change: transform;
}
```

`will-change` is a property that allows us to hint to the browser that we're going to animate the selected element, and that it should optimize for this case.

In practice, what this means is that the browser will let the GPU handle this element *all the time*. No more handing-off between CPU and GPU, no more telltale “snapping into place”.

`will-change` lets us be intentional about which elements should be hardware-accelerated. Browsers have their own inscrutable logic around this stuff, and I'd rather not leave it up to chance.

> Alternative properties
>
> Hardware acceleration has been around for a long time—longer than the `will-change` property, in fact!
>
> For a long time, it was accomplished by using a 3D transform, like `transform: translateZ(0px)`. Even with a 0px value, the browser still hands it off to the GPU, since moving in 3D space is definitely a GPU strength. There's also `backface-visibility: hidden`.
>
> When `will-change` came out, it was intended to give developers a proper, semantically-meaningful way to hint to the browser that an element should be optimized. It’s intended to be a bit of a black box; browsers are free to decide how to implement this property, to make whatever optimizations they see fit.
>
> Happily, it seems as though all of these issues have been resolved. I've done some testing, and have found that most of the time, I get the best results across modern browsers with `will-change`. That said, every now and then I run into a situation where `transform: translateZ(0px)` still works a bit better, so if you’re running into performance problems or any weird visual artifacts, it’s worth having this other method in your back pocket.

There's another benefit to hardware acceleration: we can take advantage of *sub-pixel rendering*.

Check out these two boxes. They shift down when you hover/focus them. One of them is hardware-accelerated, and the other one isn't.

```html
<style>
  .accelerated.box {
    transition: transform 750ms;
    will-change: transform;
    background: slateblue;
  }
  .accelerated.box:hover,
  .accelerated.box:focus {
    transform: translateY(10px);
  }
  
  .janky.box {
    transition: margin-top 750ms;
    will-change: margin-top;
    background: deeppink;
  }
  .janky.box:hover,
  .janky.box:focus {
    margin-top: 10px;
  }
</style>

<div class="wrapper">
  <button class="accelerated box"></button>
  <button class="janky box"></button>
</div>
```

It's maybe a bit subtle, depending on your device and your display, but one box moves much more smoothly than the other.

Properties like `margin-top` can't sub-pixel-render, which means they need to round to the nearest pixel, creating a stepped, janky effect. `transform`, meanwhile, can smoothly shift between pixels.

It isn't clear to me if this legitimately uses subpixels (the R/G/B pixel fragments we discussed in [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/02-text-rendering)), or if it uses anti-alias trickery. Either way, though, the effect is consistently smoother, on both retina and non-retina displays.

> Tradeoffs
>
> Nothing in life comes free, and hardware acceleration is no exception.
>
> By delegating an element's rendering to the GPU, it'll consume more video memory, a resource that can be limited, especially on lower-end mobile devices.
>
> This isn't as big a deal as it used to be — I've done some testing on a Xiaomi Redmi 7A, a popular budget smartphone in India, and it seems to hold up just fine. Just don't broadly apply `will-change` to elements that won't move. Be intentional about where you use it.

If you're interested in learning more about animation performance, I gave a talk on this subject at React Rally. It goes deep into this topic:
