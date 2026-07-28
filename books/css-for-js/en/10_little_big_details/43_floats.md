# Floats

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/12-floats

As we saw in [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/04-print-style-text#floats), the `float` property allows us to wrap text around images and other media, Microsoft-Word-style.

Before we had Flexbox, floats were a critical tool for constructing layouts, even though it was never designed with layouts in mind*. We don't need to use floats for layouts anymore, but that doesn't mean it's obsolete!

The CSSWG? certainly hasn't forgotten about floats. They've continued to iterate on its API, and have even added some interesting new features!

In this lesson, we'll see how floats fit into the modern CSS toolkit.

## Quick reminder

Here's how we can use the `float` property to wrap text around an image:

We can position a floated element on either side, by specifying either `float: left` or `float: right`. We can also use logical properties, `inline-start` and `inline-end`, though they have [slightly worse browser support](https://caniuse.com/mdn-css_properties_float_inline-start) (around 90% as I write this in mid-2024).

## Shapes

Historically, a floated element would "block out" a rectangle. Text would wrap around that rectangle.

Recently, floats have gained an additional superpower: they can now specify a shape for text to wrap around!

Check this out:

```html
<style>
  .floated {
    float: left;
    shape-outside: circle();
    margin-right: 24px;
  
    /* Cosmetic tweaks: */
    width: 125px;
  }
</style>

<div>
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/cat-avatar-250px.jpg" alt="Yawning kitten" />
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
  </p>
</div>
```

With another seldom-used value, `text-align: justify`, we can create magazine-style layouts:

```html
<style>
  .floated {
    float: right;
    shape-outside: circle();
    margin-left: 24px;
    width: 125px;
  }
  
  p {
    text-align: justify;
    hyphens: auto;
  }
</style>

<div>
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/cat-avatar-250px.jpg" alt="Yawning kitten" />
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
  </p>
</div>
```

`shape-outside` lets us specify a shape that text should wrap around. `circle` is the most straightforward value, but it accepts many different shapes:

- clip-path
  
  -style polygons
- SVG-style paths, to define complex straight and curved shapes
- Auto-detection, by passing a URL to an image with transparency

This is pretty magical. Check out how text wraps around my 3D avatar:

```html
<div class="wrapper">
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/me-light.png" alt="3D avatar" />
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</div>
```

In order to make this work, we add `shape-margin`, a special property that adds a gap between the opaque pixels in an image's shape and the surrounding content.

We also need to add `margin-right`, since `shape-margin` can't push the content beyond the image's content size (try removing `margin-right` to see what I mean).

`shape-outside` is a hidden gem. Most developers assume that floats aren't relevant anymore, and they miss out on some pretty cool functionality as a result! And because this effect is so rarely used, it really stands out to users.

> Browser support
>
> `shape-outside` and `shape-margin` are supported in [all major browsers](https://caniuse.com/css-shapes), but not Internet Explorer.

## Clearfixing

Floats have one notorious drawback—if you're not careful, they can break the heck out of your layout.

Watch what happens when an image is floated without much content beside it:

```html
<div class="wrapper">
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/me-light.png" alt="3D avatar" />
    Lorem Ipsum is simply dummy text.
  </p>
</div>
```

The parent `<div class="wrapper">` isn't growing to contain this image! As a result, it's spilling out the bottom.

When we float an image, we take it **out of flow.** When the parent `.wrapper` is trying to determine how tall it should be, it ignores floated elements just like it'd ignore an absolutely-positioned one.

In order to fix this, we need to rely on another legacy CSS property — `clear`.

The `clear` property allows us to place additional content below a floated element, in case we don't want it to wrap around it:

```html
<style>
  .clear {
    clear: left;
  }
</style>

<div class="wrapper">
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/me-light.png" alt="3D avatar" />
  <p>
    Lorem Ipsum is simply dummy text.
  </p>
  <p class="clear">
    This paragraph appears below the image.
  </p>
</div>
```

Even if we don't have another paragraph of text, we can leverage this mechanic to our advantage. An empty element that clears floats will cause the parent to grow to contain it!

This is commonly called a **clearfix**. It's typically abstracted away like this:

```html
<style>
  .clearfix::after {
    content: '';
    display: block;
    clear: both;
  }
</style>

<div class="wrapper">
  <div class="clearfix">
    <img
      class="floated clearfix"
      src="https://courses.joshwcomeau.com/cfj-mats/me-light.png"
      alt="3D avatar"
    />
    <p>Lorem Ipsum is simply dummy text.</p>
  </div>
</div>
```

Our parent `.wrapper` element now renders a pseudo-element that applies `clear: both` (which will clear both left and right floated elements) right after the content. It doesn't actually matter that this element is empty; the fact that it exists causes the parent to grow to include the entire floated element, and the 0px-tall element below.
