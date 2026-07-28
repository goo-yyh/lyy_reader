# Directions and Alignment

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/02-cardinality

> Video skipped.

Here's a look at the CSS produced in this video:

```css
.wrapper {
  display: flex;
  flex-direction: row; /* row, column */
  justify-content: flex-start; /* flex-end, space-between… */
  align-items: stretch; /* flex-end, baseline… */
}
```

The video uses an interactive demo unit to explore different property combinations. You can play with it yourself here:

Hello

to

the

World

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row

Show axis labels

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

## Exercises

### Dialog actions

Update this dialog so that the buttons are spaced at either end of the dialog:

![](../../images/05_flexbox_02_01_04_02_solution_a.png)

```html
<style>
  /* TODO */
</style>

<div class="wrapper">
  <div class="body">
    <h2>Are you sure?</h2>
    <p>This action cannot be undone.</p>
  </div>
  <footer class="actions">
    <button class="btn secondary">
      Cancel
    </button>
    <button class="btn primary">
      OK
    </button>
  </footer>
</div>
```

**Solution:**

> Video skipped.

### Centered

Update this playground so that our golden marble sits in the very center of the viewport:

![](../../images/05_flexbox_02_02_04_02_solution_b.png)

```html
<style>
  /* TODO */
</style>

<div class="marble"></div>
```

**Solution:**

> Video skipped.

### Equally-spaced nav items

Let's create a responsive navigation! On mobile, the items should be stacked vertically. When the viewport exceeds 300px, the items should spread out in a row, with equal spacing.

```html
<style>
  /* Mobile styles */
  ul {
    flex-direction: column;
    display: flex;
    align-items: center;
  }
  
  @media (min-width: 300px) {
    /* Desktop styles */
    ul {
      flex-direction: row;
      justify-content: space-evenly;
    }
  }
</style>

<nav>
  <ul>
    <li>
      <a href="">Home</a>
    </li>
    <li>
      <a href="">Browse</a>
    </li>
    <li>
      <a href="">Contact</a>
    </li>
  </ul>
</nav>
```

**Solution:**

> Video skipped.

The final code from the video:

```html
<style>
  ul {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  a {
    display: block;
    padding: 8px;
  }

  @media (min-width: 300px) {
    ul {
      flex-direction: row;
      justify-content: space-evenly;
    }
  }
</style>
```
