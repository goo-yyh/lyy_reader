# Backdrop Filters

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.03-backdrop-filters

The `filter` property will apply an SVG filter to the selected element, but what if we want to blur everything *behind* the element?

For example, maybe we want to add a card in front of a photo, blurring the background:

Seattle

We can accomplish this task using the `backdrop-filter` property:

On this very course platform (though not on this page), I use `backdrop-filter` to obfuscate the content behind the sticky header.

In order to ensure that the text in the header remains visible, I also add a semi-opaque background color:

```html
<style>
  header {
    background: hsl(0deg 0% 100% / 0.5);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
</style>

<header>
  <h1>Course Platform</h1>
</header>

<main>
  <h2>Module 1: Rendering Logic I</h2>
  <p class="intro">Flow layout is the “OG” layout algorithm of the web, and it's still used heavily today. In this module, we explore how to best use Flow layout in modern times. We'll also deepen our understanding of common fundamentals like the Box Model.</p>
  
  <ol>
    <li>
      Built-in Declarations and Inheritance
    </li>
    <li>
      The Cascade
    </li>
    <li>
      Directions
    </li>
    <li>
      The Box Model
      <ol>
        <li>
          Padding
        </li>
        <li>
          Border
        </li>
        <li>
          Margin
        </li>
      </ol>
    </li>
    <li>
      Flow Layout
      <ol>
        <li>
          Width Algorithms
        </li>
        <li>
          Height Algorithms
        </li>
      </ol>
    </li>
    <li>
      Margin Collapse
      <ol>
        <li>
          Rules of Margin Collapse
        </li>
        <li>
          Will It Collapse?
        </li>
        <li>
          Using Margin Effectively
        </li>
      </ol>
    </li>
    <li>
      Workshop: Agency page
    </li>
  </ol>
</main>
```

## The tip of the iceberg

`backdrop-filter` unlocks a lot of interesting, creative possibilities. It's most commonly used with the `blur` filter, but `backdrop-filter` supports the full range of filters we saw with `filter`! You can likewise combine multiple backdrop filters:

```css
.header {
  backdrop-filter:
    brightness(150%)
    hue-rotate(30deg)
    blur(5px);
}
```

It's worth experimenting with this property — it can do a lot of neat things!

> Even more realistic frosted glass
>
> `backdrop-filter: blur()` can produce a frosted glass effect, but there are some subtle issues with this property. With a bit of clever outside-the-box thinking, we can make the effect much more realistic and pleasant.
>
> I explore this concept in my new blog post, [Next-level frosted glass with backdrop-filter](https://joshwcomeau.com/css/backdrop-filter?from=platform).
