# The Magic of Calc

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/10-calc

For almost a decade now, CSS has had the ability to do math!

```css
.something {
  width: calc(100px + 24px);
  height: calc(50px + 25px * 4);
}
```

The expression will be evaluated, and the end result will be used as a value. The above example is equivalent to:

```css
.something {
  width: 124px;
  height: 150px;
}
```

We can use 4 mathematical operators:

- +
  
  (addition)
- -
  
  (subtraction)
- *
  
  (multiplication)
- /
  
  (division)

**Why would we want to do this?** For starters, it can be useful for “showing your work”. For example, which of these two declarations make it clearer that you want `.something` to take up 1/7th of the available space?

```css
.something {
  width: 14.286%;
  width: calc(100% / 7);
}
```

The *real* magic of `calc`, though, is that **it allows us to mix units:**

```css
.spill-outside {
  margin-left: -16px;
  margin-right: -16px;
  width: calc(100% + 16px * 2);
}
```

We're saying that this element should take up `100%` of its containing block's width, plus an extra 32 pixels. Pretty neat, right?

`calc` gets even cooler when we **combine it with CSS variables.** Let's take another look at the [“stacked cards” exercise](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/08-css-variables#stacked-cards):

```html
<style>
  main {
    --spacing: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing);
    padding: var(--spacing);
  }
  article {
    border-radius: var(--spacing);
    padding: var(--spacing);
  }

  @media (min-width: 350px) {
    main {
      --spacing: 16px;
    }
  }

  @media (min-width: 500px) {
    main {
      --spacing: 32px;
    }
  }
</style>

<main>
  <article>Card 1</article>
  <article>Card 2</article>
  <article>Card 3</article>
</main>
```

To refresh your memory, the setup here is that we have a stack of cards, and we want them to become more “compact” on smaller screens:

On small screens, `--spacing` is equal to 8px, and we use that value for 4 different properties. But do we *really* want to use the exact same values for them?

We can use `--spacing` as an input, and transform it to a proportional value using `calc`:

```css
article {
  padding: var(--spacing);
  border-radius: calc(var(--spacing) / 2);
  /*
    8px -> 4px
    16px -> 8px
  */
}
```

Our equation can be more complex if we want to tweak the relationship between the values:

```css
article {
  border-radius: calc(var(--spacing) / 2 + 2px);
  /*
    8px -> 6px
    16px -> 10px
  */
}
```

> Browser support
>
> `calc` feels like a modern bleeding-edge feature, but it's actually been around for a long time, and has exceptional browser support. It's been in Chrome/Firefox/Edge/Safari for years, and it **even has IE support**, all the way back to IE 9!
>
> If you need to support IE, however, there are some implementation bugs you should be aware of. Check out the “Known Issues” tab on the [caniuse “calc” support page](https://caniuse.com/calc).

## Unit conversion

We've talked about how the `rem` unit is better-suited for setting font sizes, because it can be increased or decreased by the user. But it can be harder to think in terms of rems, since they're generally multiples of 16 rather than 10.

We can use calc to convert pixels to rems.

Let's presume we want our `h2` to be 24px:

```css
h2 {
  font-size: 24px;
}
```

Assuming we haven't set a `font-size` on our HTML tag, 1rem will be equal to 16px. We can convert from pixels to rems by dividing by 16:

```css
h2 {
  /* 24 / 16 = 1.5 */
  font-size: 1.5rem;
}
```

Instead of doing this math ourselves, we can let CSS do it for us, using `calc`:

```css
h2 {
  font-size: calc(24 / 16 * 1rem);
}
```

The very first number, `24`, is our value in pixels. We can use this pattern anywhere we want to be responsible and use the `rem` unit, without having to change our mental model.

## Calculating colors and gradients

As we've learned, the HSL color model is awesome because it gives us an intuitive way to reason about color.

We can leverage that intuition to create color palettes with CSS `calc`:

```html
<style>
  :root {
    --red-hue: 0deg;
    --intense: 100% 50%;
  
    --red: hsl(
      var(--red-hue) var(--intense)
    );
    --orange: hsl(
      calc(var(--red-hue) + 20deg)
      var(--intense)
    );
    --yellow: hsl(
      calc(var(--red-hue) + 40deg)
      var(--intense)
    );
    --pinkred: hsl(
      calc(var(--red-hue) - 20deg)
      var(--intense)
    );
    --pink: hsl(
      calc(var(--red-hue) - 40deg)
      var(--intense)
    );
  }
</style>

<div class="row">
  <div
    class="demo-box"
    style="background: var(--pink)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--pinkred)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--red)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--orange)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--yellow)"
  ></div>
</div>
```

To explain what's going on here: we have a default hue, 0°. On the color wheel, 0° is "pure red". As we increase the hue, the color becomes more and more orange, and then yellow. If we spin the color wheel the other way, we veer towards pink, purple, blue.

In the code above, we're using `calc` to come up with new hues for each color. The 5 values used are -40°, -20°, 0°, 20°, and 40°.

> Negative values?
>
> When we talk about color hues in HSL, we're generally thinking of them in the range of 0° to 360°. How do negative values fit in?
>
> The trick here is that *hue is a circular value*. It's like rotating in a circle. If you rotate 360°, you're right back where you started. If you rotate 720°, it's the same thing, you've just done 2 full circles instead of 1.
>
> If 0° and 360° are the same value, it stands to reason that -20° would be the same value as 340°. Happily, we can use these values in CSS!

Being able to use `calc` with color fragments is *really* handy when it comes to CSS gradients.

We'll learn all about gradients towards the [end of the course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05-gradients), but essentially, a linear gradient has 3 components:

- A direction
- A start color
- An end color

(We can also specify more than 2 colors, but for now, we'll stick with 2).

Here's an example:

```html
<style>
  .box {
    width: 150px;
    height: 150px;
    border-radius: 2px;
    background: linear-gradient(
      45deg,
      hsl(-30deg 100% 50%),
      hsl(30deg 100% 50%)
    );
  }
</style>

<div class="box" />
```

Let's see how `calc` gives us some knobs we can turn to tweak this gradient:

```html
<style>
  :root {
    /*
      Try changing these values,
      to create new gradients!
    */
    --root-hue: 0deg;
    --range: 30deg;
  }

  .box {
    --start-color: calc(
      var(--root-hue) - var(--range)
    );
    --end-color: calc(
      var(--root-hue) + var(--range)
    );
    
    width: 150px;
    height: 150px;
    border-radius: 2px;
    background: linear-gradient(
      45deg,
      hsl(var(--start-color) 100% 50%),
      hsl(var(--end-color) 100% 50%)
    );
  }
</style>

<div class="box" />
```

Spend some time tweaking `--root-hue` and `--range`. It's fun!

## Exercise

### Art project

Let's get some practice by creating some generative art!

In the playground below, 16 boxes are drawn in a 400×400 container. Your job is to use CSS variables, `calc`, and linear gradients to come up with a unique work of art.

**There is no “right answer” for this exercise.** The goal is to experiment and have fun, while also getting comfortable using `calc` and CSS variables 😄

If you're looking for inspiration, here are some of the things I've done with this template:

**“Paintchip”**

![Generative art example](../../images/06_responsive_css_10_01_generative_art_example.png)

**“Windows”**

![Generative art example](../../images/06_responsive_css_10_02_generative_art_example.png)

**“Beach Day”**

![Generative art example](../../images/06_responsive_css_10_03_generative_art_example.png)

Now it's your turn to do some experimentation! Here's the playground. You'll find some instructions and a quick example in the CSS comments:

```html
:root {
  --box-size: 75px;
}

.box {
  width: var(--box-size);
  height: var(--box-size);
  /*
    Here's a quick example, to get you started!
    We use “--index”, a number from 1 to 16,
    to derive the “hue” for each square.
    
    If you're not sure where to start,
    try tweaking these numbers!
    
    One last tip: using a gradient instead
    of a solid color opens lots of exciting
    possibilities!
  */
  background: hsl(
    calc(var(--index) * -7deg) 100% 50%
  );
}

.row {
  display: flex;
  flex-wrap: wrap;
  width: calc(var(--box-size) * 4);
  height: calc(var(--box-size) * 4);
}

/*
  Attach a unique index to each box.
  Normally, we would do this in JS.
*/
.box:nth-of-type(1) {
  --index: 1;
}
.box:nth-of-type(2) {
  --index: 2;
}
.box:nth-of-type(3) {
  --index: 3;
}
.box:nth-of-type(4) {
  --index: 4;
}
.box:nth-of-type(5) {
  --index: 5;
}
.box:nth-of-type(6) {
  --index: 6;
}
.box:nth-of-type(7) {
  --index: 7;
}
.box:nth-of-type(8) {
  --index: 8;
}
.box:nth-of-type(9) {
  --index: 9;
}
.box:nth-of-type(10) {
  --index: 10;
}
.box:nth-of-type(11) {
  --index: 11;
}
.box:nth-of-type(12) {
  --index: 12;
}
.box:nth-of-type(13) {
  --index: 13;
}
.box:nth-of-type(14) {
  --index: 14;
}
.box:nth-of-type(15) {
  --index: 15;
}
.box:nth-of-type(16) {
  --index: 16;
}
* {
  box-sizing: border-box;
}
```

**“Solution”:**

As mentioned, there is no right answer for this exercise—the goal is to make something unique! Nevertheless, I'll share one possible creation, since I think it's valuable to see how I went about using CSS variables and `calc`:

> Video skipped.

**Warning:** There is some potentially-dizzying motion later in this video, involving multiple spinning boxes.

[View the code](https://courses.joshwcomeau.com/playground/css-variables/solution) created in this video.

You can also view the code for the images shown above:

- Paintchip
- Windows
- Beach Day

> Generative art tools
>
> Generative art is a lot of fun, but it can also be super handy! Generative illustrations can spruce up a landing page or add visual flourish to an application.
>
> Several tools have popped up which allow you to easily create generative art for your own projects.
>
> I share some of my favourites over on the Treasure Trove:
>
> - Generative Art Tools
