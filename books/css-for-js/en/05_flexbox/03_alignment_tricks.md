# Alignment Tricks

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/03-alignment-tricks

Flexbox gives us a couple pretty neat tricks when it comes to alignment. Let's learn a couple.

## Baseline alignment

A common UI pattern involves having the site's logo right before the primary navigation:

In this example, we've vertically aligned the items to `center`, but it doesn't quite look right, does it?

![A line drawn through the playground above shows center-alignment](../../images/05_flexbox_03_01_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

The trouble is that `align-items: center` isn't what we want in this case. Instead, we want to make sure the bottoms of each character are aligned, as they would be if they were written on a page.

This can be done with `align-items: baseline`:

![A line drawn through the playground above shows center-alignment](../../images/05_flexbox_03_02_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

Remarkably, this “just works” even if there are multiple DOM levels. It even works with specialized HTML elements like inputs and buttons. Here's a more complex example:

```html
<style>
  form {
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>

<form>
  <label for="email">
    <div>
      <strong>
        Email:
      </strong>
    </div>
  </label>
  <input type="email" id="email" value="test@hello.com" />
</form>
```

> Watch out for Safari!
>
> In older versions of Safari, baseline alignment was buggy when working with empty text inputs.
>
> For example, suppose we have the following setup:
>
> ![A form input with a correctly-aligned label](../../images/05_flexbox_03_03_a_form_input_with_a_correctly_aligned_label.png)
>
> We’re using `align-items: baseline` to neatly align the input’s label with the input’s content. Unfortunately, when that input is empty, the alignment shifts:
>
> ![A form input with a label stuck near the bottom of the input](../../images/05_flexbox_03_04_a_form_input_with_a_label_stuck_near_the_bottom_of_the_input.png)
>
> **Fortunately, this bug was fixed in Safari 26, released in September 2025.** That said, as I write this in early 2026, there are still *tons* of Apple users who haven’t updated to the very latest browser/OS, so it’s not quite something we can ignore just yet.
>
> Until then, the easiest solution is to add placeholder text! As long as the input has a placeholder, baseline alignment will still function correctly. If you don’t want to include any visible placeholder text, you can set it to a single whitespace character:
>
> ```html
> <input
>   type="text"
>   placeholder=" "
> />
> ```

### Centered AND baseline?

Here's an interesting thought experiment: What if we wanted to *combine* `baseline` and `center` alignment, so that the tallest item would be vertically centered, and then all siblings would be aligned to its baseline?

![A screenshot showing a logo and navigation which are baseline-aligned, but then centered within a larger container](../../images/05_flexbox_03_05_a_screenshot_showing_a_logo_and_navigation_which_are_baseline_aligned_but_then_centered_within_a_larger_container.png)

Spend a couple minutes giving it a shot. Treat it as an open-ended exercise (there is no "right answer").

```html
<style>
  nav {
    height: 100px;
    outline: 2px solid;
    display: flex;
    flex-direction: column;
  }
  ul {
    display: flex;
    justify-content: space-evenly;
    align-items: baseline;
  }
  h1 {
    font-size: 32px;
  }
</style>

<nav>
  <ul>
    <li>
      <h1>Tommy's</h1>
    </li>
    <li>
      <a href="">Home</a>
    </li>
    <li>
      <a href="">Browse</a>
    </li>
  </ul>
</nav>
```

Once you've given it a shot, see how I did it here:

> Video skipped.

> No more <h1>
>
> In the video above, the site name (“Tommy's”) is an `<h1>`. This doesn't match the playground, where the site name is inside a `<div class="logo">`.
>
> Semantically, it wasn't quite right for this to be an `h1`. Our pages should only have a single `<h1>` element, and it should reflect the name of the *page.* The site name is the same across every page, and so it doesn't tell the user anything about what each specific page is about.
>
> Sorry for any confusion!

## Align self

So far, we've been aligning all children in a group. But what if we want specific children to have specific alignments?

Flexbox gives us the `align-self` property to manage this situation!

Here's an example. Notice that the first item sticks to the start of the container, while all other children are centered:

```html
<style>
  section {
    display: flex;
    flex-direction: column;
    /* Set all children to be center-aligned */
    align-items: center;
  }
  
  a:first-of-type {
    /* Override that default alignment */
    align-self: flex-start;
  }
</style>

<section>
  <a href="">← Go back</a>
  <a href="">View account</a>
  <a href="">Make a transfer</a>
  <a href="">Request a loan</a>
</section>
```

Our interactive Flex widget has been updated, so that the final item ("World") can be given `align-self`. Check it out:

Hello

to

the

World

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row

justify-content: flex-start

justify-content: flex-end

justify-content: center

justify-content: space-between

justify-content: space-around

justify-content: space-evenly

justify-content: flex-start

align-items: stretch

align-items: flex-start

align-items: flex-end

align-items: center

align-items: baseline

align-items: stretch

align-self: stretch

align-self: flex-start

align-self: flex-end

align-self: center

align-self: baseline

align-self: flex-end

### What about justify-self?

`align-self` allows us to pick specific alignment options for each individual item along the cross (secondary) axis. But what about the primary axis?

Unfortunately, `justify-self` doesn't exist in Flexbox. And if you think about it, it kinda makes sense that it wouldn't! In fact, *it's good that it doesn't exist*.

We can solve for primary-axis positioning using other properties we'll discover, like `flex-grow`, `flex-shrink`, `flex-basis`, and `order`. These properties offer *much* more flexibility than `justify-self` would!

We'll learn all about these properties in the lessons ahead.
