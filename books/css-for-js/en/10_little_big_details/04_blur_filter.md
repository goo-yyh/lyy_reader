# Blur Filter

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.02-blur-filter

One of the most useful CSS filters is `blur`. It applies a Gaussian blur to the selected element.

Here's an example. **Try hovering or focusing the link to unblur the image:**

Blurring can be a very expensive operation, even with hardware acceleration. Be sure to test your effect on low-end devices before trying this sort of thing!

> Blurring is cosmetic
>
> When we apply a blur to an image, we obfuscate it visually, but this is a purely cosmetic effect. If someone is using a screen reader, they'll be able to access the element, and won't have any idea that the content is meant to be concealed.
>
> This can be a problem if the blurring serves a functional purpose. For example, if you're building a quiz game, and the answer is heavily blurred until the user submits their response.
>
> In these cases, you'll need to use the `aria-hidden` attribute to hide the content from screen readers. You can remove the blur filter and the aria-hidden attribute at the same time for a consistent, parallel experience.

The `blur` filter will lead to a soft, blurred edge. If you'd prefer a sharper edge, you can add `overflow: hidden` to the parent container:

```html
<style>
  a {
    /* Crop the blurred edge */
    overflow: hidden;
    /*
      Move the border-radius up,
      to preserve the sharp corner
      as well
    */
    border-radius: 8px;
  }
</style>

<a href="/">
  <img
    alt="A colourful busy street in Tokyo, Japan"
    src="https://courses.joshwcomeau.com/cfj-mats/akihabara.jpg"
  />
</a>
```

## Blurred glow

There are lots of cool things you can do with the blur filter, but I'm about to share one of my personal favourites. A design secret, if you will.

> Video skipped.

Here's the final result from the video:

```html
<style>
  .wrapper {
    position: relative;
  }
  .gradient {
    position: relative;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background-image: linear-gradient(
      deeppink,
      red,
      coral,
      gold,
      white
    );
  }
  .blurry {
    position: absolute;
    filter: blur(20px);
    transform: scale(1.3) translateX(10%) rotate(30deg);
  }
  .regular {
    filter: drop-shadow(0px 0px 25px hsl(0deg 0% 0% / 0.3));
  }
</style>

<div class="wrapper">
  <div class="gradient blurry"></div>
  <div class="gradient regular"></div>
</div>
```
