# CSS Filters

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01-filters

CSS filters allow us to leverage the ridiculous power of SVG filters from within CSS, wrapped up in a declarative, straightforward bow.

If you're not familiar with SVGs, it's an image file format that allows us to create vector graphics using an HTML-like syntax:

One of the things that make SVGs so powerful is that they have a *rich filter API*.

SVG filters tend to be wildly complex and inscrutable. Here's an example SVG filter used to create a drop-shadow effect:

```html
<svg xmlns="http://www.w3.org/2000/svg">
  <filter id="drop-shadow">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
    <feOffset dx="4" dy="8" result="offsetblur" />
    <feFlood flood-color="hsl(0deg 0% 0% / 0.2)" />
    <feComposite in2="offsetblur" operator="in" />
    <feMerge>
      <feMergeNode />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
</svg>
```

How does this work? I have no idea. 😅

Here's the cool thing, though: we can access this SVG filter from within CSS, using a *much* easier-to-understand interface:

```css
.box {
  filter: drop-shadow(4px 8px 5px hsl(0deg 0% 0% / 0.2));
}
```

CSS has access to about a dozen common SVG filters, through the use of filter functions like `drop-shadow()`.

In the lessons that follow, we'll explore some of them!
