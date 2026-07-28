# Selection Colors

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.02-selection-colors

Throughout this course, we've been using `color` and `background-color` to change the colors for the DOM nodes on our page.

What if we want to change the styles of things not clearly identifiable within the DOM, though?

In this lesson, we'll learn how to tweak the colors for text selection, scrollbars, and native form controls.

## Selection colors

By default, when we select text, a blue background is applied*:

We can tweak both the background and text color for the selection box using the `::selection` pseudo-element:

This is a small detail, but it can be surprisingly charming.

## Tweaking selection styles by element

Sometimes, you may wish to use different selection styles for different elements on the page, rather than a single "global" selection style.

For example, on this course platform, I have different selection styles depending on whether you're "on paper" (white background) or "in space" (black background).

Setting this up, however, is surprisingly tricky.

For example, try selecting the text in the paragraph:

```html
<style>
  p::selection {
    color: black;
    background-color: yellow;
  }
</style>

<p>
  This paragraph has <em>some emphasized text</em>, in the middle.
</p>
```

In certain browsers, the child `<em>` will continue to use the *default* selection styles, like this:

![screenshot showing a selected paragraph. Most of the text has a yellow background, but the three words in the middle use the default light-blue selection color](../../images/10_little_big_details_17_01_screenshot_showing_a_selected_paragraph_most_of_the_text_has_a_yellow_background.png)

[According to the spec](https://drafts.csswg.org/css-pseudo/#highlight-cascade), `::selection` styles should be inheritable, but as I write this in September 2025, both Firefox and Safari continue to violate the spec. Fortunately, Chrome has fixed this issue, and hopefully in the future, other browsers will follow suit!

In the meantime, we can use CSS variables to work around the issue:

```html
<style>
  ::selection {
    color: var(--selection-color);
    background-color:
      var(--selection-background);
  }
  
  html {
    /*
      Define global defaults for selection colors…
    */
    --selection-color:
      hsl(25deg 100% 20%);
    --selection-background:
      hsl(55deg 100% 60%);
  }
  
  figure {
    /*
      …But then override those values for specific parts of the page!
    */
    --selection-color: hsl(0deg 0% 0%);
    --selection-background:
      hsl(333deg 100% 50%);
  }
</style>

<p>
  Lorem Ipsum is simply <em>dummy text of the printing and typesetting industry</em>. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
</p>

<figure>
  <img
    alt="Handsome-looking dog"
    src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg"
  />
  <figcaption>
    Try selecting this text! The styles are different
  </figcaption>
</figure>
```

Essentially, every element on the page has the exact same `::selection` styles, but they rely on CSS variables rather than hardcoded values. When we change the value of a CSS variable, the selection styles change, *for that element and all of its descendants.*

> Accessibility concerns
>
> There are valid accessibility concerns when it comes to overriding default selection styles.
>
> Changing the default selection styles can cause confusion, especially amongst people who are still developing technological literacy, as well as those with cognitive disabilities.
>
> Personally, because I build products that are aimed at software developers, I'm comfortable tweaking the default selection colors. But you'll need to consider your own product's audience, and see if the benefits outweigh the risks.
>
> It's also important to check that the color and background color are sufficiently high-contrast, as discussed in the [Color Accessibility lesson](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.01-color-accessibility).

> Browser support
>
> This property is [universally supported](https://caniuse.com/css-selection) across desktop browsers. On mobile, it's supported by Android but not iOS.
