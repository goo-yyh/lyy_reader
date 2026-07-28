# Single-Sided Shadows

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03.02-single-sided-shadows

Sometimes, we want our shadows to be cast in a single direction. We want the shadow to be underneath the element, not spilling out in all directions!

`box-shadow` is uniquely qualified to solve this problem, because it alone takes an optional fourth argument: **spread radius.**

```css
.box {
  box-shadow: 0px 2px 4px 10px red;
  /*                       ^-- Spread! */
}
```

The spread radius allows us to *increase or decrease the size of the shadow*.

By default, spread is `0`, meaning that the shadow is the same size as the element. A spread of `2px` means that the shadow grows in every direction by 2px, becoming 4px wider and 4px taller.

box-shadow:

8px 8px 2px 0px hsl(0deg 0% 0% / 0.2)

;

Spread

How does this help us create single-sided shadows?

The reason shadows tend to spill out in all directions is because of the *blur* radius. We can use the spread radius to offset this growth, so that the shadow stays small. Then, we can use offsets to choose which side it should show under:

box-shadow:

0px 0px 0px 0px hsl(0deg 0% 0% / 0.2)

Blur / Spread

Offset

It can take some experimentation to find the right combination, depending on the effect you're after.

We can clean the code up a bit using a CSS variable, to link the blur and spread radii:

```html
<style>
  .box {
    --blur: 8px;
    --spread: calc(var(--blur) * -1);
    --offset: 12px;
    
    box-shadow:
      0px var(--offset)
      var(--blur) var(--spread)
      hsl(0deg 0% 0% / 0.2);
  }
</style>
<div class="box">
  Hello
</div>
```

These examples show the shadow on the bottom edge, as that's most common. You can change which side the shadow appears by tweaking the horizontal/vertical offsets:

```html
<style>
  .box {
    --blur: 8px;
    --spread: calc(var(--blur) * -1);
    
    box-shadow:
      12px 0px
      var(--blur) var(--spread)
      hsl(0deg 0% 0% / 0.2);
  }
</style>
<div class="box"></div>
```

The `drop-shadow` filter function does *not* take a `spread` argument, so this feature is unique to `box-shadow`.
