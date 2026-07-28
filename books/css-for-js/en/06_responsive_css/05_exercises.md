# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/05-exercises

## Disappearing sidebar

Below you'll find a two-column layout: A sidebar with navigation links, and a main content area.

Update the code so that the navigation column disappears on windows less than 700px wide:

Feel free to solve this using either mobile-first or desktop-first methodology.

**Solution:**

> Video skipped.

The code from the solution:

```css
.wrapper {
  padding: 32px;
}

.sidebar {
  display: none;
}

main {
  border-radius: 16px;
}

@media (min-width: 700px) {
  .wrapper {
    padding: 32px 0;
  }

  .sidebar {
    display: revert;
  }

  main {
    border-radius: 16px 0 0 16px;
  }
}
```

## Mobile modal

In this exercise, we're given an application with a pre-built modal, and asked to make it mobile-responsive.

Here's how it currently looks when being shrunk:

Your task is to add mobile styles, so that the modal takes up the full screen, and looks like this:

![A well-designed mobile modal](../../images/06_responsive_css_05_01_a_well_designed_mobile_modal.png)

This exercise will be solved on CodeSandbox:

- Access starter code

**Solution:**

> Video skipped.

- View final solution code

## Bonus: Building accessible modals

> Video skipped.

**Note:** In this video, I use Reach UI, but this library is no longer being actively maintained. Instead, I recommend using the `<Dialog>` component from [Radix Primitives](https://www.radix-ui.com/docs/primitives/components/alert-dialog).

Also, if you don't use React, there are other tools you can use to build accessible modals:

- a11y-dialog
  
  A Vanilla JS solution
- vue-accessible-modal
  
  (I haven't personally used this, but I poked at the demo and it seems solid)
