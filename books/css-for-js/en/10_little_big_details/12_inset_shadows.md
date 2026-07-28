# Inset Shadows

Adding the `inset` keyword makes a `box-shadow` render inside the border box. It can suggest a recessed surface, reinforce a pressed state, or add an inner highlight.

```css
.well {
  box-shadow:
    inset 0 2px 4px hsl(220deg 30% 15% / 0.25);
}
```

The remaining arguments keep the same order as an outer shadow. Positive vertical offset places the darker portion near the upper inner edge, which can make the surface appear pressed away from the viewer.

## Build a recessed frame

A convincing recessed frame combines an inset shadow on the wrapper with a corresponding outer shadow on the raised child:

```html
<div class="frame">
  <article class="tile">
    <h2>Inset frame</h2>
    <p>The inner and outer shadows share the same light direction.</p>
  </article>
</div>

<style>
  .frame {
    padding: 0.75rem;
    overflow: hidden;
    border-radius: 1rem;
    background: hsl(220deg 20% 88%);
    box-shadow:
      inset 0 3px 7px hsl(220deg 30% 15% / 0.28);
  }

  .tile {
    padding: 1.25rem;
    border-radius: 0.5rem;
    background: white;
    box-shadow:
      0 3px 7px hsl(220deg 30% 15% / 0.28);
  }
</style>
```

The two shadows use matching offset, blur, and color. One darkens the cavity; the other lifts the child, making the gap read as depth instead of ordinary padding.

## Manage overflow deliberately

A child's outer shadow can extend beyond the wrapper and break the illusion:

![Recessed frame whose child shadow spills outside the wrapper](../../images/10_little_big_details_12_01_the_moat_example_with_a_larger_shadow_and_no_overflow_management.png)

Clipping the wrapper keeps the shadow inside the rounded frame:

![Recessed frame with the child shadow clipped to the wrapper](../../images/10_little_big_details_12_02_the_moat_example_with_overflow_hidden.png)

`overflow: hidden` also clips descendants, including focus outlines and popovers. Before using it, verify that the wrapper contains no interactive child whose visible focus indicator needs to extend outside. When the design permits, additional padding or a smaller shadow can avoid clipping entirely.

Inset shadows are visual only. Do not rely on them as the sole indication of a pressed or selected control; preserve semantic state and a non-shadow cue such as text, an icon, or a border.
