# Nested Radiuses

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.01-nested-radius

Let's look at a *super common* mistake people make.

Suppose we have a rounded element in a rounded container. We use the same border-radius for both parent and child:

The corners don't *quite* look right, do they? Look at how chunky they are in the middle:

![Zoomed-in screenshot from the playground above](../../images/10_little_big_details_07_01_zoomed_in_screenshot_from_the_playground_above.png)

By using the same `border-radius`, both corners are being rounded according to their own circles:

![The dog result, but with overlapping circles drawn in the corner](../../images/10_little_big_details_07_02_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

Our corner would look more consistent if the two corners shared the same center point, like tree rings:

![The dog result, but with overlapping circles drawn in the corner](../../images/10_little_big_details_07_03_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

This way, the corners are the same thickness all the way through:

![Zoomed-in screenshot from the playground above, but with fixed corners](../../images/10_little_big_details_07_04_zoomed_in_screenshot_from_the_playground_above_but_with_fixed_corners.png)

How do we calculate this? Well, our goal is to figure out the radius of the larger circle. To do that, we'll need to sum up the inner circle's radius as well as any padding or other spacing:

![The dog result, but with overlapping circles drawn in the corner](../../images/10_little_big_details_07_05_the_dog_result_but_with_overlapping_circles_drawn_in_the_corner.png)

In this case, the correct outer radius is 24px (16px inner radius + 8px padding).

We can use `calc` and CSS variables to do this calculation for us:

```html
<style>
  .card {
    /* ⚠️ Try changing these numbers! */
    --inner-radius: 16px;
    --padding: 8px;

    border-radius: calc(
      var(--inner-radius) + var(--padding)
    );
    padding: var(--padding);
  }
  .avatar {
    border-radius: var(--inner-radius);
  }
</style>

<article class="card">
  <img
    class="avatar"
    alt="Dog avatar"
    src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg"
  />
  <h2>Spot</h2>
  <p>Perennial Good Boy. Parlimentary candidate, district 22. Dog park YIMBY.</p>
</article>
```

What if the outer radius is known, and we want to calculate the inner radius? We can do the same calculation, except we'd subtract the padding instead of adding it:

```html
<style>
  .card {
    --outer-radius: 24px;
    --padding: 8px;
    
    border-radius: var(--outer-radius);
    padding: var(--padding);
  }
  .avatar {
    border-radius: calc(
      var(--outer-radius) - var(--padding)
    );
  }
</style>

<article class="card">
  <img
    class="avatar"
    alt="Dog avatar"
    src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg"
  />
  <h2>Spot</h2>
  <p>Perennial Good Boy. Parlimentary candidate, district 22. Dog park YIMBY.</p>
</article>
```

A lot of developers come up with nested radius values by guessing / trial-and-error. And it's surprisingly hard to come up with the perfect value that way!

Hopefully, this explanation has made the process a bit more intuitive, so you can apply this logic the next time you run into this situation!
