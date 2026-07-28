# 3D Transforms

CSS elements remain flat planes, but transforms can position and rotate those planes in a three-dimensional coordinate system. Positive X points right, positive Y points down, and positive Z moves toward the viewer.

```css
.tile {
  transform:
    translate3d(2rem, 1rem, 40px)
    rotateX(12deg)
    rotateY(-20deg);
}
```

The order still matters because the functions combine into one 4-by-4 matrix.

## Perspective

Without perspective, parallel edges do not converge and changes along Z can be hard to perceive. The `perspective` property applies a shared projection to transformed children:

```css
.scene {
  perspective: 800px;
  perspective-origin: 50% 40%;
}
```

Smaller positive perspective distances produce stronger foreshortening; larger distances look flatter. Extremely small values create severe distortion and numerical stress, so practical interface scenes normally use a moderate distance related to their size.

`perspective-origin` moves the apparent viewing point. It does not move the child itself.

## Property versus function

These forms are not interchangeable:

```css
.scene {
  perspective: 800px;
}

.scene > .card {
  transform: rotateY(24deg);
}
```

```css
.card {
  transform: perspective(800px) rotateY(24deg);
}
```

The property projects the element's transformed children from one shared viewing context. The function is part of an individual element's transform list. A row of cards usually looks more coherent with one perspective property on their common scene.

## Depth and axes

Use `translateZ` to move a plane along depth:

```css
.front {
  transform: translateZ(24px);
}

.back {
  transform: translateZ(-24px);
}
```

`rotateX`, `rotateY`, and `rotateZ` rotate around each axis. `rotate3d(x, y, z, angle)` defines an arbitrary axis vector.

The visual result depends on perspective, transform origin, and function order. Build one axis at a time and inspect the computed transform rather than guessing from a long matrix.

## Transform origin in 3D

`transform-origin` accepts an optional Z offset:

```css
.lid {
  transform-origin: left center -12px;
  transform: rotateY(-35deg);
}
```

Changing the origin changes the pivot, not the element's layout position. A hinge, door, or card flip becomes easier to understand when the pivot matches the object being represented.

## Back faces

When a plane rotates away from the viewer, its reverse side is normally visible as a mirrored surface. `backface-visibility: hidden` suppresses that painted back face:

```css
.face {
  backface-visibility: hidden;
}
```

This is visual behavior, not an accessibility switch. Hidden back faces can still exist in the DOM. Avoid placing duplicate interactive controls on two faces unless application state also controls focus, pointer behavior, and the accessibility tree.

## Practice

Create one accessible button that flips between a front and back design. The button itself must remain the only interactive control. Reduced-motion mode should switch instantly instead of rotating.

## Solution

```html
<button class="flip-card" type="button" aria-pressed="false">
  <span class="flip-card__inner" aria-hidden="true">
    <span class="flip-card__face flip-card__front">Question</span>
    <span class="flip-card__face flip-card__back">Answer</span>
  </span>
  <span class="visually-hidden">Question. Show answer</span>
</button>
```

```css
.flip-card {
  width: 12rem;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: 0;
  border-radius: 0.75rem;
  background: transparent;
  perspective: 700px;
  cursor: pointer;
}

.flip-card__inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transform: rotateY(0);
  transition: transform 420ms ease-in-out;
}

.flip-card[aria-pressed='true'] .flip-card__inner {
  transform: rotateY(180deg);
}

.flip-card__face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: inherit;
  backface-visibility: hidden;
}

.flip-card__front {
  color: white;
  background: #2867a3;
}

.flip-card__back {
  color: #17324d;
  background: #dcecff;
  transform: rotateY(180deg);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .flip-card__inner {
    transition: none;
  }
}
```

```js
const card = document.querySelector('.flip-card');
const label = card.querySelector('.visually-hidden');

card.addEventListener('click', () => {
  const pressed = card.getAttribute('aria-pressed') === 'true';
  const nextPressed = !pressed;

  card.setAttribute('aria-pressed', String(nextPressed));
  label.textContent = nextPressed
    ? 'Answer. Show question'
    : 'Question. Show answer';
});
```

The two visual faces are hidden from assistive technology. One button owns focus and exposes the current action through its accessible label.
