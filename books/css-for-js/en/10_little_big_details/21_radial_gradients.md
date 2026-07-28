# Radial Gradients

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.02-radial-gradients

A radial gradient emanates outwards in a circle from a single point

Gradient Function

linear-gradient

radial-gradient

Here it is in code:

In some ways, the different gradient functions in CSS are quite similar. They all work on the principle of accepting multiple color stops and hints, and interpolating color between them.

They do have some differences, though!

The optional first argument for radial gradients is a bit funky. It's sort-of a position, sort-of a size.

Here's an example:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: radial-gradient(
      50% 100%,
      deeppink,
      gold
    );
  }
</style>

<div class="box"></div>
```

We're saying that the gradient's "core" should span half of the available width, and the full height. This creates a tall, skinny ellipse.

Gradient ellipses get really complicated really fast, and honestly, I've never found I needed to go down that rabbit hole. Instead, let's focus on circular radial gradients.

We can "lock in" the shape using the `circle at` prefix. We'll use it here to create a sunset effect:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: radial-gradient(
      circle at 50% 100%,
      white 0%,
      yellow 10%,
      gold 20%,
      coral 30%,
      skyblue
    );
  }
</style>

<div class="box"></div>
```

Here's how this works: we're creating a circular gradient centered at `(50%, 100%)` — the midpoint along the bottom edge. The colors radiate outwards from this point, and I use color stop percentages to define the shape I want.

> Gradient sunset
>
> Codepen user [Marty](https://codepen.io/msaetre) has created a *ridiculously beautiful* interactive sunset using linear and radial gradients:
>
> Check it out for yourself [on Codepen](https://codepen.io/msaetre/pen/nlsJL)!

If you're interested in going deeper and learning the ins and outs of radial gradients, MDN has a fantastic [in-depth article on the subject](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient()).
