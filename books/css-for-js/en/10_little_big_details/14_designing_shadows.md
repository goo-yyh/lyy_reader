# Designing Shadows

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.05-shadow-design

It's one thing to know how to use the shadow CSS properties, and another to create realistic, lush-looking shadows!

In this lesson, we'll look at some strategies for creating beautiful, life-like shadows. We'll also learn how to implement some advanced shadow tricks.

## Why even use shadows?

Shadows imply elevation, and bigger shadows imply more elevation. If we use shadows strategically, we can create the illusion of depth, as if different elements on the page are floating above the background at different levels.

Here's a simulation that shows what the shadows imply:

![](../../images/10_little_big_details_14_01_fake_logo.svg)

Log in

Sign up

## Are you sure?

This action cannot be undone.

Cancel

Confirm

Include Elevation

Yes

No

The best websites and web applications feel tactile and genuine, as if the browser is a window into a different world. Shadows help sell that illusion.

There's also a tactical benefit here as well. By using different shadows on the header and dialog box, we create the impression that the dialog box is closer to us than the header is. Our attention tends to be drawn to the elements closest to us, and so by elevating the dialog box, we make it more likely that the user focuses on it first. We can use elevation as a tool to direct attention.

When I use shadows, I do it with one of these purposes in mind. Either I want to increase the prominence of a specific element, or I want to make my application feel more tactile and life-like.

In order to achieve these goals, though, we need to take a holistic view of the shadows in our application.

## Creating a consistent environment

For a long time, I didn't really use shadows correctly 😬.

When I wanted an element to have a shadow, I'd add the `box-shadow` property and tinker with the numbers until I liked the look of the result.

Here's the problem: by creating each shadow in isolation like this, you'll wind up with a mess of incongruous shadows. If our goal is to create the illusion of depth, we need each and every shadow to match. Otherwise, it just looks like a bunch of blurry borders:

In the natural world, shadows are cast from a light source. The direction of the shadows depends on the position of the light.

**Move your cursor around the box** (or, focus and use the arrow keys) to see what I mean:

Hover, focus, or tap to interact

In general, we should decide on a single light source for all elements on the page. It's common for that light source to be above and slightly to the left:

![Illustration showing the light source above and to the left](../../images/10_little_big_details_14_02_illustration_showing_the_light_source_above_and_to_the_left.svg)

If CSS had a real lighting system, we would specify a position for one or more lights. Sadly, CSS has no such thing.

Instead, we shift the shadow around by specifying a horizontal offset and a vertical offset. In the image above, for example, the resulting shadow has a 4px vertical offset and a 2px horizontal offset.

Here's the first trick for cohesive shadows: **every shadow on the page should share the same ratio**. This will make it seem like every element is lit from the same very-far-away light source, like the sun.

Next, let's talk more about elevation. How can we create the illusion that an element is lifting up towards the user?

We'll need to tweak all 4 variables in tandem to create a cohesive experience.

Experiment with this demo, and notice how the values change:

box-shadow:

4.0px 8.0px 8.0px hsl(0deg 0% 0% / 0.38)

;

Elevation

With this strategy, the first two numbers—horizontal and vertical offset—scale together in tandem. In this particular case, the vertical offset is always 2x the horizontal one.

Two other things happen as the card rises higher:

- The blur radius gets
  
  larger
  
  .
- The shadow becomes
  
  less opaque
  
  .

(I'm also increasing the size of the card, for even more realism. In practice, it can be easier to skip this step.)

There are probably complex mathematical reasons for why these things happen, but we can leverage our intuition as humans that exist in a lit world.

If you're in a well-lit room, press your hand against your desk (or any nearby surface) and slowly lift up. Notice how the shadow changes: it moves further away from your hand (larger offset), it becomes fuzzier (larger blur radius), and it starts to fade away (lower opacity). If you're not able to move your hands, you can use reference objects in the room instead. Compare the different shadows around you.

Because we have so much experience existing in environments with shadows, we don't really have to memorize a bunch of new rules. We just need to *apply our intuition* when it comes to designing shadows. Though this does require a mindset shift; we need to start thinking of our HTML elements as physical objects.

So, to summarize:

1. Each element on the page should be lit from the same global light source.
2. The
  
  box-shadow
  
  property represents the light source's position using horizontal and vertical offsets. To ensure consistency, each shadow should use the same ratio between these two numbers.
3. As an element gets closer to the user, the offset should increase, the blur radius should increase, and the shadow's opacity should decrease.
4. You can skip some of these calculations by using our intuition.

### Layering

Modern 3D illustration tools like Blender can produce realistic shadows and lighting by using a technique known as *raytracing*.

![3D render of a scared-looking ghost](../../images/10_little_big_details_14_03_3d_render_of_a_scared_looking_ghost.png)

In raytracing, hundreds of beams of lights are shot out from the camera, bouncing off of the surfaces in the scene hundreds of times. This is a computationally-expensive technique; it can take minutes to hours to produce a single image!

Web users don't have that kind of patience, and so the `box-shadow` algorithm is much more rudimentary. It creates a box in the shape of our element, and applies a basic blurring algorithm to it.

As a result, our shadows will never look photo-realistic, but we can improve things quite a bit with a nifty technique: *layering*.

Instead of using a single box-shadow, we'll stack a handful on top of each other, with slightly-different offsets and radiuses:

```html
<style>
  .traditional.box {
    box-shadow:
      0 6px 6px hsl(0deg 0% 0% / 0.3);
  }
  .layered.box {
    box-shadow:
      0 1px 1px hsl(0deg 0% 0% / 0.075),
      0 2px 2px hsl(0deg 0% 0% / 0.075),
      0 4px 4px hsl(0deg 0% 0% / 0.075),
      0 8px 8px hsl(0deg 0% 0% / 0.075),
      0 16px 16px hsl(0deg 0% 0% / 0.075)
    ;
  }
</style>

<section class="wrapper">
  <div class="traditional box"></div>
  <div class="layered box"></div>
</section>
```

By layering multiple shadows, we create a bit of the subtlety present in real-life shadows.

This technique is described in detail in Tobias Ahlin's wonderful blog post, “[Smoother and Sharper Shadows with Layered box-shadow](https://tobiasahlin.com/blog/layered-smooth-box-shadows/)”.

How do we figure out the settings for each shadow layer? I've created a tool to help. You can check it out here: [joshwcomeau.com/shadow-palette](https://www.joshwcomeau.com/shadow-palette/)

![Shadows are tweaked in a tool](../../images/10_little_big_details_14_04_shadows_are_tweaked_in_a_tool.png)

You can learn how to get the most out of this tool in the [associated blog post](https://www.joshwcomeau.com/css/introducing-shadow-palette-generator/).

You can also check out my write-up for how I use another tool [over in the Treasure Trove](https://courses.joshwcomeau.com/css-for-js/treasure-trove/004-shadow-generator).

> Performance tradeoff
>
> Layered shadows are undeniably beautiful, but they do come with a cost. If we layer 5 shadows, our device has to do 5x more work!
>
> This isn't as much of an issue on modern hardware, but it *can* slow rendering down on older inexpensive mobile devices.
>
> As always, be sure to do your own testing! In my experience, layered shadows don't affect performance in a significant way, but I've also never tried to use dozens or hundreds at the same time.
>
> Also, it's probably a bad idea to try animating a layered shadow.

### Color-matched shadows

So far, all of our shadows have used a semi-transparent black color, like `hsl(0deg 0% 0% / 0.4)`. This isn't actually ideal.

When we layer black over our background color, it doesn't just make it darker; it also desaturates it quite a bit.

Compare these two boxes:

```html
<style>
  body {
    background-color:
      hsl(220deg 100% 80%);
  }
  .black.box {
    background-color:
      hsl(0deg 0% 0% / 0.25);
  }
  .darker.box {
    background-color:
      hsl(220deg 100% 72%);
  }
</style>

<section class="wrapper">
  <div class="black box"></div>
  <div class="darker box"></div>
</section>
```

The box on the left uses a transparent black. The box on the right matches the color's hue and saturation, but lowers the lightness. We wind up with a much more vibrant box!

A similar effect happens when we use a darker color for our shadows:

To my eye, neither of these shadows is quite right. The one on the left is too desaturated, but the one on the right is *not desaturated enough*; it feels more like a glow than a shadow!

It can take some experimentation to find the Goldilocks color:

By matching the hue and lowering the saturation/lightness, we can create an authentic shadow that doesn't have that “washed out” grey quality.

> The relationship between saturation and lightness
>
> When we tweak an HSL color's lightness, it appears to affect its saturation as well. Check out this example: both boxes are fully saturated, but the right-side box is *so* much more vivid:
>

>
> This happens because there just isn't as much "pigment" in the colors at high/low lightness values. The saturation can't affect the overall color as much.
>
> This is most obvious at the extremes:
>
> - hsl(0deg 0% 100%)
>
>   is pure white, with 0% saturation.
> - hsl(0deg 100% 100%)
>
>   is
>
>   also
>
>   pure white, even with full saturation.
>
> If we set lightness to 95%, there *is* a difference, but it's subtle:
>
> hsl(0deg 0% 95%)
>
> hsl(0deg 100% 95%)
>
> The same thing is true for very-dark colors:
>
> hsl(0deg 0% 10%)
>
> hsl(0deg 100% 10%)
>
> When we're right in the middle of the lightness spectrum, however, the full range of saturation is available:
>
> hsl(0deg 0% 50%)
>
> hsl(0deg 100% 50%)
>
> Here's how I think about it: 50% lightness is the "default" version for all hues. Lightness has no effect when it's at 50%.
>
> When we increase or decrease lightness from that 50% sweet spot, we reduce the amount of pigment in the color. It's impossible for a color to be fully saturated *and* light or dark.
>
> The saturation % is a relative measure, based on how much pigment is available at a given lightness.
>
> This is why we had to lower the saturation in our shadow example earlier! The lightness shifted closer to the 50% sweet spot, and so a wider range of saturation was available. To keep the perceived vividness the same, we had to reduce the saturation percentage.

## Putting it all together

We've covered 3 distinct ideas in this tutorial:

1. Creating a cohesive environment by coordinating our shadows.
2. Using layering to create more-realistic shadows.
3. Tweaking the colors to prevent “washed-out” gray shadows.

Here's an example that applies all of these ideas:

> Shadows on dark
>
> If your application has a dark-colored background (either by default or as part of a dark-mode theme), you might be wondering: can you still use shadows to create a sense of elevation?
>
> It's definitely a bit trickier, and it isn't possible if your app uses a *very* dark, near-black background color. But in some cases, we can still make use of shadows to an extent.
>
> The trick is to go much heavier on the opacity.
>

>
> Here's a quick example:
>
> Even with much-higher opacity values, the effect is still fairly subdued.
>
> What if your application uses an even-darker background color? You probably won't be able to get much use out of shadows, but that's alright! Shadows are just one tool out of many that can be used to create emphasis or separation.

### Fitting into a design system

As we [discussed in Module 3](https://courses.joshwcomeau.com/css-for-js/03-components/10-component-libraries#design-systems-and-design-tokens), the design world has been moving towards a "design system" mentality. Rather than picking one-off color values, we should have a standardized palette, and all colors should come from that collection.

The shadows we've seen need to be customized depending on their elevation and environment. This might seem counter-productive, in a world with design systems and finite design tokens. Can we really “tokenize” these sorts of shadows?

We definitely can! Though it will require the assistance of some modern tooling.

For example, here's how I'd solve this problem using React, styled-components, and CSS variables:

I have a static `ELEVATIONS` object, which defines 3 elevations. The color data for each shadow uses a CSS variable, `--shadow-color`.

Every time I change the background color (in `Wrapper` and `BlueWrapper`), I also change the `--shadow-color`. That way, any child that uses a shadow will automatically have this property inherited.

I do fully recognize that many of us work on codebases with established design systems, and squeezing this in isn't so simple. It's up to you to decide whether it's worth the trouble or not!
