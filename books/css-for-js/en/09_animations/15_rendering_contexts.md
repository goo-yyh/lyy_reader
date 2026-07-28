# 3D Rendering Contexts

A stacking context and a 3D rendering context answer different questions. A stacking context groups ordinary painting order. A 3D rendering context lets transformed planes share a coordinate space so depth can affect how they intersect and sort.

## Establishing shared 3D space

`transform-style: preserve-3d` allows transformed descendants to participate in shared depth:

```css
.scene {
  perspective: 900px;
}

.object {
  transform-style: preserve-3d;
}

.object__front {
  transform: translateZ(30px);
}

.object__back {
  transform: translateZ(-30px);
}
```

The perspective belongs on the ancestor that views the scene. The preserve-3d value belongs on the transformable element whose descendants need shared depth.

`transform-style` is not inherited. Every intermediate transformable ancestor that must extend the same 3D context needs `preserve-3d`.

## Flattening

The initial value is `flat`. A flat element renders its descendants as a group before that group participates in its parent's 3D scene. Their internal Z differences no longer sort against content outside the flattened group.

```css
.scene {
  perspective: 900px;
}

.group {
  transform-style: flat;
}
```

Flattening is useful when a component should behave as one card. It is a bug when a child was expected to pass in front of or behind a sibling elsewhere in the scene.

## Grouping properties that force flattening

Some effects require descendants to be rendered into one intermediate image. On an element that specifies `preserve-3d`, these values force the used transform style to `flat`. Important examples include:

- `opacity` below `1`;
- a non-`none` `filter`;
- clipping through `clip-path`, masks, or legacy `clip`;
- `isolation: isolate` or non-normal `mix-blend-mode`;
- paint containment;
- `overflow` values other than `visible` or `clip`.

The precise grouping list belongs to the transform and related specifications and can evolve. When depth unexpectedly disappears, inspect every ancestor between the plane and the scene.

## Use wrappers to separate responsibilities

Do not ask the same element to preserve depth, clip content, fade as a group, and apply filters. Split those jobs:

```html
<div class="scene-clip">
  <div class="scene">
    <div class="object">
      <div class="object__layer object__layer--near"></div>
      <div class="object__layer object__layer--far"></div>
    </div>
  </div>
</div>
```

```css
.scene-clip {
  overflow: hidden;
  border-radius: 1rem;
}

.scene {
  perspective: 900px;
}

.object {
  position: relative;
  min-height: 12rem;
  transform-style: preserve-3d;
}

.object__layer {
  position: absolute;
  inset: 2rem;
}

.object__layer--near {
  background: rgb(255 175 75 / 0.8);
  transform: translateZ(50px);
}

.object__layer--far {
  background: rgb(55 120 210 / 0.8);
  transform: translateZ(-30px);
}
```

Clipping happens outside the element that preserves depth. The scene provides projection, and the object owns the shared 3D context.

## Depth order is not ordinary `z-index`

Within one 3D rendering context, accumulated Z position and plane intersection influence rendering. `z-index` still participates in stacking rules, but it is not a universal override for 3D depth.

At the boundary of a flattened group or another stacking context, the entire group is compared with outside content. If a plane must cross that boundary, restructure the scene rather than escalating arbitrary `z-index` values.

## Browser differences and testing

Complex intersecting planes, clipping, filters, text rasterization, and backface edges have historically exposed rendering differences. Parsing support does not prove identical output.

Test:

- each target engine at multiple device pixel ratios;
- the middle of an animation, not only endpoints;
- zoom and text scaling;
- focus outlines and hit testing;
- reduced-motion state;
- screenshots for critical visual geometry.

Keep a flat fallback when the 3D effect is ornamental.

## Practice

The following object has lost depth. Identify the cause and restructure it:

```css
.scene {
  perspective: 800px;
}

.stack {
  overflow: hidden;
  transform-style: preserve-3d;
}
```

## Solution

`overflow: hidden` is a grouping value, so it forces `.stack` to flatten. Move clipping to an outer wrapper:

```css
.clipper {
  overflow: hidden;
}

.scene {
  perspective: 800px;
}

.stack {
  transform-style: preserve-3d;
}
```

The corresponding hierarchy is `.clipper > .scene > .stack`. Each element now has one rendering responsibility.
