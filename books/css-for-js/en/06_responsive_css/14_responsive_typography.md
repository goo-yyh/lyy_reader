# Responsive Typography

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/14-responsive-typography

Here's a surprisingly complicated question: should text get bigger or smaller when viewed on a mobile device (compared to a desktop monitor)?

You might think that text should shrink, so that it can fit on the narrower display. Or, you might feel like text should grow *larger*, so that users don't have to squint to be able to read it.

The answer to this question will depend on the type of text we're talking about.

## Body text

“Body text” is the text in our paragraphs and lists. It's the baseline text that fills most of our pages.

When it comes to body text, the answer to the question above is surprisingly simple: **it should stay the same size across all devices.**

Why? Because device manufacturers have already done the hard work of making sure that font sizes are consistent!

Here's a photo of me holding my phone, up in front of a desktop display showing the same website:

![A hand holding a phone open to the Washington Post, in front of a desktop monitor showing the same page](../../images/06_responsive_css_14_01_a_hand_holding_a_phone_open_to_the_washington_post_in_front_of_a_desktop_monitor_showing_the_same_page.jpg)

I did my best to simulate "real" conditions: the phone is about as far from the camera as it usually is from my eyes, and ditto for the desktop monitor.

When we compare the *perceived size* of the body text, it takes up about as much space in my field of view:

![Cropped snippets from the last photo, showing how the text from both sites is almost identical in size](../../images/06_responsive_css_14_02_cropped_snippets_from_the_last_photo_showing_how_the_text_from_both_sites_is_almost_identical_in_size.png)

Critically, *this text is the same font-size on both screens.* The Washington Post isn't doing any trickery to achieve this effect. Font sizes are more-or-less perceptually uniform across devices.

We generally want our body text to be [at least 16px](https://www.smashingmagazine.com/2011/10/16-pixels-body-copy-anything-less-costly-mistake/). Anything less and users will need to hold the phone uncomfortably close to their face, or do a bunch of pinch-and-zooming.

**What about on very large displays?** As counter-intuitive as it is, most web applications use the same font size regardless of display size. Facebook, Twitter, and Google generally stick around 16px no matter how big the screen gets! That said, it's somewhat common for content-heavy sites like blogs to use larger font sizes, up to 21px, for body text.

> Font size units
>
> As we've discussed, we don't want to use the `px` unit when it comes to typography. This is because browsers let users pick a default font size, but that won't work if we use "absolute" units like pixels.
>
> So, when we say that body text should be at least 16px, what we're really saying is that it should be at least 1rem. The `rem` unit is relative to the root font size, which defaults to 16px in all browsers.
>
> What if we want to set a different baseline font size, in an accessible way? The following code works:
>
> ```css
> html {
>   font-size: 125%;
> }
> ```
>
> Even though we *can* do this, I wouldn't personally recommend it*. It's a widely-accepted convention that 1rem is equal to 16px. We're just making things more complicated if we change that convention.

## Smaller text

In addition to the "body" text found in paragraphs and lists, we also have smaller bits of text that annotate or label things.

For example, photo captions tend to be quite small:

```html
<style>
  figure {
    max-width: 150px;
    border: 2px solid;
    padding: 8px;
  }
  figcaption {
    font-size: 0.75rem;
    text-align: center;
    padding-top: 8px;
  }

  img {
    display: block;
    width: 100%;
  }
</style>

<figure>
  <img
    alt="A grumpy-looking cat"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg"
  />
  <figcaption>
    Figure 1: Cat
  </figcaption>
</figure>
```

Is this a problem? I think it depends on the circumstances. If the text is relatively unimportant (eg. copyright notices in the footer), I don't mind if folks have to pinch-to-zoom to read it. But if the content is important, we should bump it up on mobile so that it's easier to read:

```css
@media (max-width: 550px) {
  figcaption {
    font-size: 1rem;
  }
}
```

### Form fields

Form input fields like `<input>` and `<select>` generally have a pretty small default font size. This makes them hard to read on mobile devices.

To compensate, iOS Safari will automatically zoom in to focused form fields with small text, to make them easier to read. While this does make them more legible, it makes everything else harder and more tedious.

Fortunately, there is an easy fix: **Safari only zooms in if the fields are smaller than 16px**.

Check out this video showing the difference:

By default, iOS will zoom in so that the input text is *the equivalent* of 16px. We can skip this zoom by setting the text to 16px by default:

```css
input, select, textarea {
  font-size: 1rem;
}
```

If you have an iOS device, you can try out the following demo. Try tapping each input:

- courses.joshwcomeau.com/demos/safari-inputs

The only difference between the two inputs is that the second has a font-size of `1rem`.

## Headings

When it comes to headings, we need a slightly different approach.

Mobile devices are very narrow, and they can't fit that many characters per line. Large headings feel awkward:

```html
<style>
  main {
    /* Simulating an iPhone */
    width: 320px;
    height: 560px;
    border: 3px solid;
    padding: 8px 16px;
    overflow: auto;
  }
  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5em;
  }
</style>

<main>
  <h1>
    This is a headline that contains information about this page.
  </h1>
  <p>
    Notice how "cramped" the heading feels. On narrow phone screens, this text is too big and ornery to be a pleasant reading experience.
  </p>
</main>
```

2.5rem (40px) isn't an unreasonable font size for a large desktop heading, but it's totally unwieldy on mobile. It takes up most of the screen!

One way to deal with this is to use media queries; we can decrease the font size on mobile devices:

```css
h1 {
  font-size: 2.5rem;
}

@media (max-width: 550px) {
  h1 {
    font-size: 1.75rem;
  }
}
```

But there's another option: we can choose a fluid value so that the font scales smoothly with the viewport width.

This concept is discussed in the next lesson.
