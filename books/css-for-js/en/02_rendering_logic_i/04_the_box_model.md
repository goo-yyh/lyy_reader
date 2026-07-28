# The Box Model

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/04-the-box-model

The most common CSS-related job-interview question is probably this:

> Can you explain the box model?

It's the CSS version of "what is a closure?", or "what's the difference between classical and prototypal inheritance?".

Because it's such a common question, you may have read about it when prepping for job interviews, or maybe it was taught to you at a bootcamp. Typically, though, the answer given is quite shallow, and glosses over a lot of details. This is unfortunate, since the Box Model is a critical part of CSS' rendering model!

Over the next few lessons, we'll go a bit deeper, and learn about how the browser uses the box model to dictate layout.

## Winter Layers

The four aspects that make up the box model are:

1. Content
2. Padding
3. Border
4. Margin

A helpful analogy is to imagine a person out for a winter walk, wearing a big poofy coat:

![illustration of a man in a winter coat, with scarf and hat](../../images/02_rendering_logic_i_04_01_illustration_of_a_man_in_a_winter_coat_with_scarf_and_hat.png)

- The
  
  content
  
  is the person themselves, the human being inside the coat.
- The
  
  padding
  
  is the polyester stuffing in the coat. The more stuffing there is, the more poofed-up the coat will be, and the more space the person will take up.
- The
  
  border
  
  is the material of the coat. It has a thickness and a color, and it affects the person's appearance.
- The
  
  margin
  
  is the person's “personal space”. As we've learned in recent years, it's good to have 2 meters (6 feet) of space around us.

We'll learn more about each of these properties; beyond just the conceptual model, there's a surprising amount of nuance when it comes to using them effectively!

## Debugging in the browser

> Video skipped.

## Box Sizing

When we say that an element should have a `width` of `100%`, what does that actually mean?

It turns out, the browser might have a slightly different interpretation than you do. Let's explore.

> Exercise content skipped.

Here's what it looks like in the Chrome devtools:

![screenshot of the thing element, showing the box model calculations](../../images/02_rendering_logic_i_04_02_screenshot_of_the_thing_element_showing_the_box_model_calculations.png)

When we set our `.box` to have `width: 100%`, we're saying that the box's *content size* should be equal to the available space, `500px`. The padding and border is *added on top*.

Our box winds up being 548px wide because it adds 20px of padding and 4px of border to each side: `500 + 20 * 2 + 4 * 2`.

The same thing happens with height: because the element is empty, it has a content size of 0px, with the same border and padding added on top.

This behaviour is surprising, and generally not what we want as developers! Thankfully, browsers provide an escape hatch.

The `box-sizing` CSS property allows us to change the rules for size calculations. The default value (`content-box`) only takes the inner content into account, but it offers an alternative value: `border-box`.

With `box-sizing: border-box`, things behave **much** more intuitively.

> Video skipped.

Play with the snippet from this video here:

```html
<section>
  <p>Hello World</p>
</section>
```

### A new default

Instead of having to remember to swap box-sizing on every layout element, we can set it as the default value for *all* elements with this handy CSS snippet:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

This is the very first rule in my [custom CSS reset](https://www.joshwcomeau.com/css/custom-css-reset/), and arguably the most important. Everything is just so much more intuitive with this box-sizing model!

> Why the pseudo-elements?
>
> You might be wondering: why do we need to add `*::before` and `*::after`? Shouldn't the wildcard selector (`*`) select *everything*?
>
> Well, yes and no. The `*` selector will select all *elements*, but `::before` and `::after` aren't considered elements. They're *pseudo*-elements. And so we need to select them explicitly.
