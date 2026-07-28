# Media Queries

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/03-media-queries

The web is an incredibly broad platform: the same HTML and CSS might be tasked with running on a 5" phone screen and a 72" TV!

In order to accommodate screens of different shapes and sizes, CSS features **media queries**, which allow us to apply different CSS in different scenarios.

Responsive design is a *huge* part of modern front-end development, and it's a topic we'll dive deep into, later on in the course. For now, let's focus on the fundamental concepts.

Media queries use the `@media` syntax. You can kinda think of it as an `if` statement in JavaScript:

```js
// JavaScript
if (condition) {
  // Some JS that will run if the condition is met.
}
```

```css
/* CSS */
@media (condition) {
  /* Some CSS that'll run if the condition is met. */
}
```

Let's look at an example:

```html
<style>
  @media (max-width: 300px) {
    .thing {
      font-weight: bold;
      text-align: center;
      background: peachpuff;
    }
  }
</style>

<p class="thing">
  Hello there!
</p>
```

In this case, the condition is `max-width: 300px`. If the window is between 0px and 300px wide, the CSS within will be applied.

By default, you should see some plain black text, since the window will naturally be larger than 300px wide. You can resize the “Result” area to see the styles get applied:

> Video skipped.

(Sorry, mobile users — unfortunately, this demo only works on desktop computers!)

> **About these playgrounds**
>
> Normally, in order to test a media query, you need to resize the entire window. Why is it that we can trigger a media query by resizing the white box inside the playground?
>
> The playground uses *iframes*. An iframe is an embedded HTML document within the main HTML document. It's a page within a page.
>
> When you resize the partition between code and preview, you're resizing the embedded document. The media query runs in the context of that inner page.

## Hiding content

It's common to use media queries to have alternative interfaces depending on the screen size.

In this demo, we will only ever see one of these HTML elements at a time:

```html
<style>
  .large-screens {
    display: none;
  }

  @media (min-width: 300px) {
    .large-screens {
      display: block;
    }
    .small-screens {
      display: none;
    }
  }
</style>

<div class="large-screens">
  I only show up on large screens.
</div>
<div class="small-screens">
  Meanwhile, you'll only see me on small ones.
</div>
```

`display: none` is a declaration that removes an element from the rendering process; it's as if it doesn't exist. By default, we'll hide any elements with the `large-screens` class.

If our window is at least 300px wide, however, we apply special overrides. This includes showing `large-screens` elements, and hiding `small-screens` elements.

This is useful for UI that is only intended to be shown for specific device sizes. For example, a site might have a row of navigation links on desktop and a hamburger icon on mobile.

## Valid conditions

Inside the parentheses, we typically use either `max-width` to add styles on small screens, or `min-width` to add styles on larger ones.

The syntax looks quite a lot like the declaration syntax, especially since `max-width: 1023px` is a valid CSS declaration! Unfortunately, this is misleading; In the context of a media query, `max-width` is a “media feature”, not a CSS property. They just happen to share the same name.

Not all CSS properties have corresponding media features. For example, this snippet is not valid:

```css
/* 🚫 Not valid, since `font-size` can't be queried */
@media (font-size: 32px) {

}
```

## Nested media queries

In the old days, the typical way of working with media queries was to have separate chunks of CSS for each breakpoint. It was common to structure our stylesheet like this:

```css
/* Default (desktop) styles */
.wrapper {
  /* ... */
}
.title {
  /* ... */
}
.hero-image {
  /* ... */
}

/* Tablet styles */
@media (max-width: 768px) {
  .wrapper {
    /* ... */
  }
  .title {
    /* ... */
  }
  .hero-image {
    /* ... */
  }
}

/* Mobile styles */
@media (max-width: 440px) {
  .wrapper {
    /* ... */
  }
  .title {
    /* ... */
  }
  .hero-image {
    /* ... */
  }
}
```

This organizational structure always felt a bit off to me. Rather than group our styles by device type, I would rather keep all of the styles for a given element in 1 spot. This is *especially* worthwhile when working with component-based frameworks like React, as we’ll see later in this course.

Wouldn’t it be nice if we could do something like this instead?

```css
.wrapper {
  /* Default (desktop) styles here */

  @media (max-width: 768px) {
    /* Tablet styles */
  }

  @media (max-width: 440px) {
    /* Mobile styles */
  }
}
```

Rather than have three separate `.wrapper` rules spread across three separate chunks of CSS, I’m instead *nesting* the media queries within a single `.wrapper` rule. Way nicer!

When I first released this course, this wasn’t considered valid CSS. We needed to use CSS preprocessors like Sass/Less to transform this code into the browser-friendly top-level structure shown above.

**Fortunately, CSS now officially supports nesting!** As I write this update in December 2025, nesting is available across all major browsers, though [it’s still a bit below 90% total support](https://caniuse.com/css-nesting).

Here’s a full example, showing how we can nest media queries:

```html
<style>
  .large-screens {
    display: none;
    
    @media (min-width: 300px) {
      display: block;
    }
  }

  .small-screens {
    @media (min-width: 300px) {
      display: none;
    }
  }
</style>

<div class="large-screens">
  I only show up on large screens.
</div>
<div class="small-screens">
  Meanwhile, you'll only see me on small ones.
</div>
```

I like this a lot more!

Most of this course was created before CSS nesting was widely-available, and even today (in December 2025), I think it’s a good idea to use a preprocessor or some other tool to “flatten” nested styles, to make sure our work displays correctly for the largest percentage of people. We’ll learn all about preprocessors later in the course.
