# Media Queries

The web is an incredibly broad platform: the same HTML and CSS might be tasked with running on a 5" phone screen and a 72" TV!

In order to accommodate screens of different shapes and sizes, CSS features **media queries**, which allow us to apply different CSS in different scenarios.

Responsive design builds interfaces that remain usable across different viewports, input modes, user preferences, and output media. This section starts with viewport-width queries, the most familiar form.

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

By default, a viewport wider than 300px shows plain black text. Resize the browser viewport across the 300px boundary to observe the conditional styles.

> **Media queries inside iframes**
>
> An iframe is an embedded HTML document with its own viewport. A media query in the iframe's stylesheet responds to the iframe viewport, not to the dimensions of the outer page. This is why resizing an embedded preview can trigger its media queries without resizing the entire browser window.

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

Grouping every breakpoint into a separate block can scatter one component's styles across the stylesheet. Native nesting offers another option: keep a component's default and conditional rules together.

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

Instead of three `.wrapper` rules in separate sections, the media queries are *nested* inside one `.wrapper` rule.

This pattern once required a preprocessor such as Sass or Less. Native CSS now supports nested style rules and nested conditional at-rules, including `@media`.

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

Nesting can keep a component's base and conditional rules together. Check the browser targets for your product; if older browsers are in scope, a build tool can flatten the nested rules. Native nesting is not identical to every Sass feature—for example, it does not concatenate selector text such as `&__child`.
