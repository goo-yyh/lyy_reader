# Focus Outlines

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.03-focus-outlines

The `outline` property is a bit sneaky.

When we apply outline styles to a non-interactive element, like a `<div>` or a `<p>`, it essentially acts like a border. It takes on a solid color with hard edges.

Non-interactive outlines will look the same across all browsers and devices, just like a border.

When we focus an *interactive* element, though, we're treated to a browser-specific “focus outline”. This outline is controlled with the `outline` property as well, but it's a fundamentally different beast.

## Customizing focus outlines

What happens if we change the `outline-color` property of a focus outline?

Try it for yourself:

If you're using Chrome, you should see a “focus outline”, but with a red color instead of blue.

On Firefox and Safari, though, this property has no effect.

The `outline-color` property is [broadly supported](https://caniuse.com/outline), but that support is about *typical* outlines. Not focus outlines.

Is there a way to “force” focus outlines to behave like typical outlines, so that we can apply a custom color? We can, but we probably shouldn't.

Here's how we can do it:

```html
<style>
  a:focus {
    outline: 2px solid red;
  }
</style>

<a href="/">Typical link</a>
```

Specifically, by setting `outline-style` to `solid` in the `outline` shorthand, we override the focus outline, and replace it with a standard outline.

**Here's why this is usually a bad idea, though:** focus outlines are a tried-and-true convention, one that users have come to expect. The default styling is instantly recognizable as a focus indicator. The non-focus outlines look more like borders, and people don't associate borders with focus. That's my opinion on the matter, at least.

For browsers that support it, changing `outline-color` alone is a happy compromise. We can tailor the focus indicator to our app's theme without fundamentally changing it. A red focus outline is still recognizable as a focus outline.

As we've said many times in this course, we should be OK with different people having different experiences, so long as each person has a good experience. We can still use `outline-color` even though it isn't supported in all browsers because our application is fully usable either way.
