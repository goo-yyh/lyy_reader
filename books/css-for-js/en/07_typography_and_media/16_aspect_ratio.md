# Aspect Ratio

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-aspect-ratio

As we saw earlier, images have an *intrinsic* aspect ratio. We can see this in action by passing the exact same CSS to images with different intrinsic ratios:

The 3 images above are each given the same height (200px), but they wind up taking up *drastically* different widths, because of their natural aspect ratios.

What if we wanted them all to have the same aspect ratio? We could accomplish this by giving them all the same width and height, and using `object-fit` to avoid stretching:

This is handy — we can tweak the `width` and `height` to change the effective aspect ratio for all images.

But what if we *don't know* the specific pixel size? Maybe our images use a percentage-based width. Or, the image will grow and shrink inside a Flex container.

How can we scale our images proportionally, at a prescribed aspect ratio?

We can do that with the help of a brand-new property, `aspect-ratio`:

```html
<style>
  img {
    width: 30%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
  }
</style>

<section>
  <img
    alt="A wide-open outdoor concrete area. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
  />
  <img
    alt="A modular building against a blue sky. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
  />
  <img
    alt="A unique building with inset curves. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
  />
</section>
```

> Your browser doesn't support this property
>
> If you're seeing this block, it means you're using a browser that doesn't support the `aspect-ratio` property.
>
> Further down, we discuss fallbacks for unsupported browsers, but I haven't implemented those fallbacks for the interactive playgrounds on this page, to keep the code as simple as possible. To get the most out of this lesson, I **highly recommend** temporarily switching to a supported browser. Chrome, Firefox, and Edge all support this property.
>
> Sorry for the inconvenience!

The `aspect-ratio` property takes two slash-separated numbers, like `4 / 3` or `7 / 11`. This is a ratio of width to height; an aspect ratio of `2 / 1` means that the image will be twice as wide as it is tall.

**This new feature is huge.** It allows us to auto-calculate the height of an element based on its dynamic width, whether that's a percentage or a flex-grow ratio.

Here's another example, using Flexbox. Try changing the `aspect-ratio` to see how nifty it is!

```html
<style>
  section {
    display: flex;
    gap: 8px;
  }
  .image-wrapper {
    flex: 1;
  }
  img {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
  }
</style>

<section>
  <div class="image-wrapper">
    <img
      alt="A wide-open outdoor concrete area. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
    />
  </div>
  <div class="image-wrapper">
  <img
    alt="A modular building against a blue sky. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
  />
  </div>
  <div class="image-wrapper">
  <img
    alt="A unique building with inset curves. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
  />
  </div>
</section>
```

The `aspect-ratio` property isn't specific to images, either; it works on *any element*, including notoriously-tricky ones like `<video>` tags or iframes.

## Padding fallback

The `aspect-ratio` has [very solid browser support](https://caniuse.com/mdn-css_properties_aspect-ratio) nowadays, but it'll never be supported in Internet Explorer. If we want to support *all* browsers, we can rely on an old hack using `padding-bottom`.

Here's what the code looks like:

```html
<style>
  .image-wrapper {
    flex: 1;
  }
  .padding-hack {
    height: 0px;
    padding-bottom: 100%;
    position: relative;
  }
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>

<section>
  <div class="image-wrapper">
    <div class="padding-hack">
      <img
        alt="A wide-open outdoor concrete area. Architecture"
        src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
      />
    </div>
  </div>
  <div class="image-wrapper">
    <div class="padding-hack">
      <img
        alt="A modular building against a blue sky. Architecture"
        src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
      />
    </div>
  </div>
  <div class="image-wrapper">
    <div class="padding-hack">
      <img
        alt="A unique building with inset curves. Architecture"
        src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
      />
    </div>
  </div>
</section>
```

What the heck is going on here?

If we inspect it in the developer tools, we're given a bit of a hint:

![Screenshot of the results pane, showing the image with a green box overlay](../../images/07_typography_and_media_16_01_screenshot_of_the_results_pane_showing_the_image_with_a_green_box_overlay.png)

![Screenshot of the developer tools' box visualization](../../images/07_typography_and_media_16_02_screenshot_of_the_developer_tools_box_visualization.png)

The `.padding-hack` element has been given a height of `0px`, so its content box is 228px by 0px. But the resulting image is square, because it has 228px of bottom padding, exactly the same amount as the width.

As we saw [in Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/05-padding#units), **percentages in padding always refer to width.** When we set `padding-bottom: 50%`, for example, we're saying that the element's bottom padding should be half of its width. Not its height.

So by combining 0px height with a percentage-based `padding-bottom`, we can recreate any aspect ratio:

```css
.padding-hack {
  /* Equivalent to `aspect-ratio: 2 / 1` */
  height: 0px;
  padding-bottom: 50%;
}

.padding-hack-other {
  /* Equivalent to `aspect-ratio: 5 / 7` */
  height: 0px;
  padding-bottom: calc(7 / 5 * 100%);
}
```

The problem with this alternative is that the element's content box will be 0px tall. We need this element to hold an image, but it can't do it with 0px of usable space!

We can solve that with *absolute positioning*. The `.padding-hack` element becomes a containing block with `position: relative`. Our image uses absolute positioning to take it out of flow and fill that containing block.

This fallback approach is a pain. It's hacky and it pollutes our markup. Is there an alternative?

## Progressive enhancement

In most cases, the `aspect-ratio` property is used to add a bit of visual polish, for presentational purposes. It isn't usually required for functionality.

Given that *most* browsers support it, it's reasonable to ask: can we start using it, and provide a different-but-still-good alternative experience, for those using unsupported browsers?

I think so. Here's one way to do this:

```html
<style>
  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  @supports (aspect-ratio: 1 / 1) {
    img {
      height: revert;
      aspect-ratio: 1 / 1;
    }
  }
</style>

<section>
  <div class="image-wrapper">
    <img
      alt="A wide-open outdoor concrete area. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
    />
  </div>
  <div class="image-wrapper">
    <img
      alt="A modular building against a blue sky. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
    />
  </div>
  <div class="image-wrapper">
    <img
      alt="A unique building with inset curves. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
    />
  </div>
</section>
```

On supported browsers, our images will all scale as squares:

On unsupported browsers, a fixed 200px height will be used instead:

To accomplish this, we’re using [feature queries](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/19-feature-queries), discussed in the previous module.
