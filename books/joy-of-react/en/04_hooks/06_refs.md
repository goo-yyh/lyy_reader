# Refs

Most React interfaces can use declarative data flow: return elements from props and state, then let React update the DOM. Imperative browser APIs are different. Focusing an input, controlling media, measuring a node, or drawing to Canvas requires access to the real DOM object.

## Starting from Canvas

HTML Canvas draws graphics through JavaScript commands. Outside React, code might query the element and obtain a two-dimensional drawing context:

```js
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

// Draw a 200 × 100 pink rectangle:
ctx.fillRect(0, 0, 200, 100);
```

`ctx` is the drawing surface. Passing `'2d'` returns a two-dimensional context; WebGL provides GPU-backed graphics APIs.

In React, a global `document.querySelector` should not guess which node belongs to a component. Several Canvas instances may exist, and any one of them may mount, update, or unmount. The `ref` attribute provides a node reference that follows React's commit lifecycle.

A callback ref receives the underlying DOM node:

```jsx
<canvas
  width={200}
  height={200}
  ref={function (canvas) {
    console.log(canvas); // <canvas> DOM node
  }}
/>
```

React calls the callback after attaching the DOM node and detaches the old ref when the node is removed or a different callback takes its place. A drawing function can receive that node directly:

```jsx
<canvas
  width={200}
  height={200}
  ref={function (canvas) {
    if (canvas) {
      draw(canvas);
    }
  }}
/>
```

The null check skips drawing when the ref is detached. A more common requirement is to draw only after the user clicks a button, so the event handler also needs access to the node.

## Why a local variable is fragile

The following version assigns the node to a local variable and reads it from the click handler:

```jsx
function ArtGallery() {
  let canvas;

  return (
    <main>
      <div className="canvas-wrapper">
        <canvas
          ref={function (ref) {
            canvas = ref;
          }}
          width={200}
          height={200}
        />
      </div>
      <button
        onClick={() => {
          draw(canvas);
        }}
      >
        Draw!
      </button>
    </main>
  );
}

function draw(canvas) {
  // Code omitted
}
```

It may work in this small example, but every render creates a new local variable and a new inline ref callback. Because the callback identity changes, React detaches the old ref and attaches the new one even when the DOM node stays the same. A local variable is also not React's supported container for data that must persist across renders.

## Using `useRef`

`useRef` returns a stable object. The component instance keeps the same object, and its mutable value lives in the `current` property:

```jsx
function ArtGallery() {
  // 1. Create a “ref”, a box that holds a value.
  const canvasRef = React.useRef(null); // { current: null }

  return (
    <main>
      <div className="canvas-wrapper">
        <canvas
          // 2. Capture a reference to the <canvas> tag,
          // and put it in the “canvasRef” box.
          //
          // { current: <canvas> }
          ref={canvasRef}
          width={200}
          height={200}
        />
      </div>
      <button
        onClick={() => {
          // 3. Pluck the <canvas> tag from the box,
          // and pass it onto our `draw` function.
          draw(canvasRef.current);
        }}
      >
        Draw!
      </button>
    </main>
  );
}
```

Its lifecycle is:

1. During the initial render, `canvasRef.current` is `null`.
2. After React commits the `<canvas>` to the DOM, it writes the node to `canvasRef.current`.
3. React updates `current` if the target node changes.
4. React restores `current` to `null` when the node is removed.

An event handler can therefore read the current node at interaction time. A ref is an escape hatch: do not use mutable `current` values to decide JSX during render. Data that changes the interface belongs in state, and changing `current` does not trigger a re-render.

## Complete drawing example

The button in this example clears the Canvas and draws a Pokéball:

```jsx
import React from 'react';

function ArtGallery() {
  // 1. Create a “ref”, a box that holds a value.
  const canvasRef = React.useRef(null); // { current: null }

  return (
    <main>
      <div className="canvas-wrapper">
        <canvas
          // 2. Capture a reference to the <canvas> tag,
          // and put it in the “canvasRef” box.
          //
          // { current: <canvas> }
          ref={canvasRef}
          width={200}
          height={200}
        />
      </div>

      <button
        onClick={() => {
          // 3. Pluck the <canvas> tag from the box,
          // and pass it onto our `draw` function.
          draw(canvasRef.current);
        }}
      >
        Draw!
      </button>
    </main>
  );
}

function draw(canvas) {
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 200, 200);

  ctx.beginPath();
  ctx.rect(30, 90, 140, 20);
  ctx.fillStyle = 'black';
  ctx.fill();
  ctx.closePath();

  ctx.beginPath();
  ctx.arc(100, 97, 75, 1 * Math.PI, 2 * Math.PI);
  ctx.fillStyle = 'tomato';
  ctx.fill();
  ctx.closePath();

  ctx.beginPath();
  ctx.arc(100, 103, 75, 0, 1 * Math.PI);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.closePath();

  ctx.beginPath();
  ctx.arc(100, 100, 25, 0, 2 * Math.PI);
  ctx.fillStyle = 'black';
  ctx.fill();
  ctx.closePath();
  ctx.beginPath();
  ctx.arc(100, 100, 19, 0, 2 * Math.PI);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.closePath();
}

export default ArtGallery;
```

> Not just for DOM nodes!
>
> `useRef` creates a mutable container that persists across renders, so it can also hold a timer ID, an external-library instance, or a latest value that does not participate in rendering.
>
> Use state when changing a value should update the interface. Use a ref when imperative code needs the value and changing it should not render. DOM nodes remain the most common use case.
