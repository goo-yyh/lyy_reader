# Contoured Shadows

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.01-contoured-shadows

As we saw earlier, many CSS filters are designed to work well with images. It seems like they're plucked straight from Photoshop!

`filter: drop-shadow` continues this trend.

In Photoshop, when you add a drop shadow to a layer, it applies that shadow to the *opaque pixels* in the layer. It doesn't form a rectangle around the layer itself!

This means that if we use `filter: drop-shadow` on an image that supports transparency (eg. png, gif, svg), the shadow will apply to the non-transparent parts of the image:

![3D avatar of a man](../../images/10_little_big_details_10_01_3d_avatar_of_a_man.png)

Shadow

filter

box-shadow

none

This effect isn't limited to images, either—it works for any DOM node!

Check out this example, with child elements spilling over the edge:

## Hi!

Shadow

filter

box-shadow

none

When we apply `filter: drop-shadow` to an element, it contours that element and all of its descendants (even non-contiguous ones, like the smaller circle!), and applies the shadow to that shape.

Here it is in code:

```html
<style>
  .card {
    filter: drop-shadow(
      2px 4px 8px hsl(0deg 0% 0% / 0.4)
    );
  }
</style>

<article class="card">
  <h2>Hi!</h2>
  <div class="decoration one"></div>
  <div class="decoration two"></div>
</article>
```

This is pretty remarkable, isn't it?

We can even apply `filter: drop-shadow` to a *group* of elements, to make sure we don't have any "shadow overlap":

```html
<style>
  /*
    Apply the shadow to the grid parent,
    not the individual grid elements!
  */
  .grid {
    filter: drop-shadow(
      2px 4px 32px hsl(0deg 0% 0% / 0.4)
    );
  }
</style>

<main class="grid">
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
</main>
```

This can prevent the unsightly overlap that happens when `box-shadow` is used on tightly-grouped siblings:

### box-shadow

![4 white boxes using box-shadow](../../images/10_little_big_details_10_02_4_white_boxes_using_box_shadow.png)

### filter: drop-shadow

![4 white boxes using drop-shadow](../../images/10_little_big_details_10_03_4_white_boxes_using_drop_shadow.png)

Toggle

Expand

With this sort of superpower, you might be wondering: what's the point of `box-shadow`? Shouldn't we just use `filter: drop-shadow` all the time?

Not so fast — `box-shadow` has a few unique tricks up its sleeves as well. We'll explore them over the next couple of lessons.

> Safari quirks
>
> Sometimes, `filter: drop-shadow` produces some really funky effects in Safari.
>
> For example, I had been using a drop-shadow on the “notes” feature in this course platform. Aravind, a student, pointed out that when annotating certain types of content, some pretty glitchy behaviour could occur:
>
> Over the past year, I've occasionally noticed quirks with Safari and drop-shadow. It's fine 95% of the time, but you should definitely test your drop shadows on Safari to make sure they aren't glitchy!
>
> This quirk is specifically with `filter: drop-shadow`. `box-shadow` works consistently.
