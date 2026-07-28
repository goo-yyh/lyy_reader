# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/16-sticky-exercises

## 1. Sticky header

Probably the most common use case for `position: sticky` is to create a sticky header!

Unlike fixed positioning, we can even be a little bit fancy—let's add a slight bit of “cushion”, so that the header doesn't stick immediately:

```html
<style>
  header {
    height: 50px;
    background: slateblue;
    color: white;
    position: sticky;
    top: 0;
    opacity: 0.96;
  }
</style>

<header>
  <ul>
    <li>Home</li>
    <li>About</li>
    <li>Contact</li>
  </ul>
</header>

<main>
  <p>Hello world!</p>
</main>
```

**The Solution:**

> Video skipped.

(The CSS is structured slightly differently in the video; I rearranged things after receiving some feedback that it was confusing!)

## 2. Fix the bug

In the following playground, I expect the pink square to stick to the top edge on scroll, but it isn't working!

Can you figure out why?

```html
<header style="position: relative">
  <div class="sticky"></div>
</header>
<main>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
</main>
```

**The Solution:**

> Video skipped.

**Note:** An even better solution might be to move the `position: sticky` to the header! Make the entire header stick, rather than the pink box within. The best solution will depend on the particular circumstances in any given situation.
