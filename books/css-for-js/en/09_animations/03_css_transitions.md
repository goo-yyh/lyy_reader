# CSS Transitions

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions

The most fundamental tool in our toolbox when it comes to animations is the `transition` CSS property.

`transition` allows us to smooth out the changes that occur in our application. Instead of an element teleporting from one spot to another, it glides between the two.

In order for us to use `transition`, we need some CSS that changes. Here's an example of a button that moves **without any animation**:

On hover, we apply a transform that shifts the element up by 10 pixels. The moment the cursor crosses our button, it gets repainted in its new position.

We can instruct the browser to *interpolate* from one state to another with `transition`:

As we'll discover, the `transition` property is highly configurable, but only two values are required:

1. The name of the property we wish to animate
2. The duration of the animation

If you plan on animating multiple properties, you can pass it a comma-separated list:

```css
.btn {
  transition: transform 250ms, opacity 400ms;
}

.btn:hover {
  transform: scale(1.2);
  opacity: 0;
}
```

> Selecting all properties
>
> `transition-property` takes a special value: `all`. When `all` is specified, any CSS property that changes will be transitioned.
>
> It can be tempting to use this value, as it saves us a good chunk of typing if we're animating multiple properties, but **I recommend not using it.**
>
> At some point in the future, you (or someone on your team) will change this CSS. You might add a new declaration that you *don't* want to transition. It's better to be specific, and avoid any unintended animations.
>
> Animation is like salt: too much of it spoils the dish.

## Timing functions

When we talk about “motion” on the web, we're really talking about *simulated* motion. The pixels themselves aren't moving across the display!

What we're really doing is more like a flipbook. Each frame draws the element at a slightly different position. If we do this fast enough, it appears like fluid motion, but it's an optical illusion.

Let's look at an example. Click the "Play" button to animate the circle from left to right:

Timeline

(the first time you run this animation, it might be a bit janky, but it should run smoother on subsequent plays!)

To understand this visualization: each faded circle is a "ghost", like in oldschool racing games. It shows a single frame that was previously painted. Normally, your monitor only shows each frame for a small fraction of a second, but I've added these "ghosts" to help us understand what's actually happening when we animate an element.

In this animation, we're using a **linear timing function**. This means that the element moves at a constant pace; our circle moves by the same amount each frame.

Progression

Time

There are several timing functions available to us in CSS. We can specify which one we want to use with the `transition-timing-function` property:

```css
.btn {
  transition: transform 250ms;
  transition-timing-function: linear;
}
```

Or, we can pass it directly to the `transition` shorthand property:

```css
.btn {
  transition: transform 250ms linear;
}
```

`linear` is rarely the best choice — after all, pretty much nothing in the real world moves this way*. Good animations mimic the natural world, so we should pick something more organic!

Let's run through our options.

### ease-out

`ease-out` comes charging in like a wild bull, but it runs out of energy. By the end, it's pootering along like a sleepy turtle.

Timeline

Try scrubbing with the timeline; notice how drastic the movement is in the first few frames, and how subtle it becomes towards the end.

If we were to graph the displacement of the element over time, it'd look something like this:

Progression

Time

**When would you use `ease-out`?** It's most commonly used when something is entering from off-screen (eg. a modal appearing). It produces the effect that something came hustling in from far away, and settles in front of the user.

### ease-in

`ease-in` is the opposite of `ease-out`. It starts slow and speeds up:

Timeline

Here's what it looks like on a graph:

Progression

Time

Note that `ease-in` is pretty much exclusively useful for animations that end with the element offscreen or invisible; otherwise, the sudden stop can be jarring.

It can be worthwhile to combine `ease-in` and `ease-out` when something enters and exits the viewport, like a modal.

### ease-in-out

Next up, `ease-in-out`. It's the combination of the previous two timing functions:

Timeline

This timing function is *symmetrical*. It has an equal amount of acceleration and deceleration.

Progression

Time

I find this curve most useful for anything that happens in a loop (eg. an element fading in and out, over and over).

It's a big improvement over `linear`, but before you go slapping it on everything, let's look at one more option.

### ease

`ease` is very similar to `ease-in-out`, with one key difference: it isn't symmetrical. It features a brief ramp-up, and *lots* of deceleration:

Timeline

**`ease` is the default value** — if you don't specify a timing function, `ease` gets used. This tends to be a good thing: `ease` is a great option in most cases. Unless you're specifically going for a different effect, `ease` makes a lot of sense.

Progression

Time

> Time is constant
>
> An important note about all of these demos: *time is constant*. Timing functions describe how a value should get from 0 to 1 over a fixed time interval, **not** how quickly the animation should complete. Some timing functions may feel faster or slower, but in these examples, they all take exactly 1 second to complete.

### Custom curves

If the provided built-in options don't suit your needs, you can define your own custom easing curve, using the cubic bézier timing function!

```css
.btn {
  transition:
    transform 250ms cubic-bezier(0.1, 0.2, 0.3, 0.4);
}
```

All of the values we've seen so far are really just presets for this `cubic-bezier` function. The `linear` value can also be represented as `cubic-bezier(0, 0, 1, 1)`.

Coming up with custom curves can be difficult, but it's extremely worthwhile. I share my tool of choice, and how I use it, over in the Treasure Trove:

- cubic-bezier

You can also pick from this [extended set of timing functions](https://easings.net/). Though beware: a few of the more outlandish options won't work in CSS.

![A screenshot of many different types of timing function curves](../../images/09_animations_03_01_a_screenshot_of_many_different_types_of_timing_function_curves.png)

> Time for me to come clean
>
> I have a confession to make: the demonstrations above, showing the different timing functions, were exaggerated.
>
> In truth, timing functions like `ease-in` are more subtle than depicted, but I wanted to emphasize the effect to make it easier to understand. The `cubic-bezier` timing function makes that possible!
>

>
> As an example, here's what `ease-out` really looks like:
>
> Timeline
>
> Progression
>
> Time
>
> If you'd like to use my custom juiced-up alternatives, you can do so with the following declarations:
>
> ```css
> .btn {
>   /* ease-out */
>   transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
>
>   /* ease-in */
>   transition-timing-function: cubic-bezier(0.75, 0, 1, 1);
>
>   /* ease-in-out */
>   transition-timing-function: cubic-bezier(0.645, 0.045, 0.355, 1);
>
>   /* ease */
>   transition-timing-function: cubic-bezier(0.44, 0.21, 0, 1);
> }
> ```

## Delays

Have you ever tried to mouse over a nested navigation menu, only to have it close before you get there?

![A mouse moves to access a dropdown, but the dropdown closes before it gets there, since the mouse left the surface area of the dropdown](../../images/09_animations_03_02_a_mouse_moves_to_access_a_dropdown_but_the_dropdown_closes_before_it_gets_there_since_the_mouse_left_the_surface_area_of_the_dropdown.gif)

Image courtesy of [Ben Kamens](https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown)

As a JS developer, you can probably work out why this happens: the dropdown only stays open while being hovered! As we move the mouse diagonally to select a child, our cursor dips out of bounds, and the menu closes.

This problem can be solved in a rather elegant way without needing to reach for JS. We can use `transition-delay`!

```css
.dropdown {
  opacity: 0;
  transition: opacity 400ms;
  transition-delay: 300ms;
}

.dropdown-wrapper:hover .dropdown {
  opacity: 1;
  transition: opacity 100ms;
  transition-delay: 0ms;
}
```

`transition-delay` allows us to keep things status-quo for a brief interval. In this case, when the user moves their mouse outside `.dropdown-wrapper`, nothing happens for 300ms. If their mouse re-enters the element within that 300ms window, the transition never takes place.

After 300ms elapses, the `transition` kicks in normally, and the dropdown fades out over 400ms.

> Why no shorthand?
>
> So far, we've been using the `transition` shorthand to bundle all our transition-related values together. `transition-delay` can also be used with the shorthand:
>
> ```css
> .dropdown {
>   opacity: 0;
>   transition: opacity 250ms 300ms;
> }
> ```
>
> Personally, I prefer not to use the shorthand for `transition-delay`.
>

>
> Because both duration and delay take the same value type (time), it's easy to confuse them, to get mixed up about which is which.
>
> The specification makes it clear that when multiple numbers are passed, the first one will be duration, the second will be delay. But it's difficult to remember!
>
> Ultimately, though, both approaches are valid. And honestly, I still reach for the shorthand out of laziness sometimes.

## Doom flicker

> Video skipped.

This video describes a "doom flicker", a common animation bug where an element jumps up and down quickly in an unintentional, unpleasant way:

![A button flickers unpleasantly up and down when the cursor sits near the bottom](../../images/09_animations_03_03_a_button_flickers_unpleasantly_up_and_down_when_the_cursor_sits_near_the_bottom.gif)

Here's the "before" code:

And here's the "after" solution code:

To solve this problem, we **separate the trigger from the effect.** We listen for hovers on the parent `<button>`, but apply the transformation to a child element. This ensures that the hover target won't move out from under the cursor.

This works because **hover states bubble up**, just like `mouseEnter` events in JavaScript. When we hover over `.btn-contents`, we're also hovering over all of its ancestors (`.btn`, `body`, etc).
