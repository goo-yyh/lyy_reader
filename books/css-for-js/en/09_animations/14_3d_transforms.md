# 3D Transforms

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/13-3d-transforms

So far, we've been thinking primarily in two dimensions: we've been moving stuff left-to-right and top-to-bottom.

CSS comes with a surprisingly robust 3D engine, one that we can leverage to do all kinds of fancy stuff.

For example, here's how we can rotate an element in 3D space:

transform:

rotateX

(

0

deg);

Angle

Axis

x

y

z

Let's explore how this 3D environment works.

## Isometric vs. perspective

Remember “Where's Waldo?”, the puzzle game where you had to find a red-striped thrill-seeker on a mission to find the world's most chaotic environments?

![A standard “Where's Waldo puzzle, lots of chaos and people”](../../images/09_animations_14_01_a_standard_where_s_waldo_puzzle_lots_of_chaos_and_people.jpg)

![](../../images/09_animations_14_02_wheres_waldo_solution.jpg)

There's something a bit curious about these puzzles: there's no perspective.*

In real life, things that are further away appear smaller to us. A smartphone held a few inches from our face will appear larger than a TV across the room.

If this “Where's Waldo?” puzzle was a photograph, the people near the top should appear much smaller than the people at the bottom. But they're all drawn to the same scale.

This is known as **isometric projection**. Artists use this to achieve a certain effect. Another example is popular pixel artist [Eboy](https://www.eboy.com/):

![Isometric drawing of a city](../../images/09_animations_14_03_isometric_drawing_of_a_city.png)

By contrast, **perspective projection** mimics how things appear in real life, where things vanish into the distance:

![Perspective drawing of a rural road with trees](../../images/09_animations_14_04_perspective_drawing_of_a_rural_road_with_trees.jpg)

Source

By default, the 3D engine in CSS will assume that we want to use **isometric projection**. Everything will be the same size, no matter how far away it is. We can switch to a perspective projection using the `perspective` CSS property:

Enable Perspective

true

false

When we switch to *perspective projection*, things suddenly appear "3D". When an element moves away from the user, it gets smaller. When it rotates along the X or Y axis, we can tell which edge is closer to us, and which edge is further away.

In order to switch to *perspective projection*, we also need to pass it a length value:

```css
perspective: 250px;
```

The value we pass to `perspective` can be thought of as a measure of how close the user is to the screen.

If the user is *right next* to the screen, small changes in position will appear **huge**. Imagine spinning a card that's only a few inches from your face.

If the user is further away, though, that same motion will appear smaller and more subtle.

We can choose a `perspective` value based on how attention-grabbing we want our animation to be:

perspective:

250

px;

Perspective

> Pixels?
>
> It's a bit weird to use pixels for perspective, isn't it? What does it mean for the user to be 500 pixels away from the screen, exactly?
>
> Interestingly, CSS does have units for both inches and centimeters. This is totally valid CSS:
>
> ```css
> .box-wrapper {
>   perspective: 20cm;
> }
> ```
>
> The trouble is that the browser doesn't actually have enough information for this to be trustworthy / accurate. `1cm` is equivalent to `38px`, on all devices, no matter the pixel density or screen size.*
>
> As weird as it is, pixels is the right choice. Experiment with different values until you find one that feels right, based on the effect you're going for!

## Applying perspective

There are two different ways to apply perspective. The first is with the `perspective` CSS property:

```html
<style>
  .container {

  }
  .box {
    transform: rotateX(45deg);
  }
</style>

<div class="container">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

Note that the `perspective` property needs to be set **on the parent element**. It's kind of like `display: grid`; we set `perspective` to control how the *children* will be presented.

The cool thing about the `perspective` property is that it *groups the children into the same environment*. Our 3 cards above are each rendered a little differently, based on their position within the box.

Essentially, the box's position within the perspective-parent will control what angle we see it at. We can see this by moving a rotated box — try moving your mouse around in the “Result” pane:

```html
import React from 'react';
import styled from 'styled-components';

function App() {
  const [x, y] = useMousePosition();

  return (
    <Wrapper
      style={{ perspective: '400px' }}
    >
      <Box
        style={{
          transform: `
            translate(${x}px, ${y}px)
            rotateX(30deg)
          `,
        }}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /*
    Prevent horizontal scrollbar when
    box is moved to edge of screen
  */
  overflow: hidden;
`;

const Box = styled.button`
  width: 50px;
  height: 50px;
  background: slateblue;
  border: none;
`;

/*
  React hook that dynamically sets the user's current
  cursor position.
*/
function useMousePosition() {
  const [position, setPosition] = React.useState([0, 0]);

  React.useEffect(() => {
     function handleMouseMove(ev) {
      setPosition([ev.clientX, ev.clientY]);
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return position;
}

export default App;
```

(You can also view a [keyboard-friendly version](https://courses.joshwcomeau.com/playground/move-box-in-3d-keyboard) of this demo!)

### The perspective function

In addition to the `perspective` property, there is also a `perspective()` transform function:

```css
.box {
  transform: perspective(250px) rotateX(45deg);
}
```

Unlike the `perspective` property, the `perspective()` function will give each transformed element its own little environment.

```html
<style>
  .box {
    transform: perspective(250px) rotateX(45deg);
  }
</style>

<div class="container">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

I tend to prefer using the `perspective` property, since I generally want my siblings to share an environment, for a more realistic effect.
