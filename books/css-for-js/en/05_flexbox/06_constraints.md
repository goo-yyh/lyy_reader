# Constraints

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/06-constraints

We've seen how properties like `flex-grow`, `flex-shrink`, and `flex-basis` can be used to control the *proportions* between siblings in a flex container.

What if we want to set hard limits, though, rather than ratios?

Fortunately, a familiar set of properties can help us out here: `min-width`/`max-width` and `min-height`/`max-height`.

In a flex row, `flex-basis` works just like `width`, and it *also* respects the constraints set by `min-width` and `max-width`.

For example: say we have three children with their own ratios, but we want to clamp each one to a minimum width of 75px. Try resizing this playground to see the effect:

We're effectively changing the “minimum content size” to be a hardcoded value, rather than relying on the size of the element's children.

We can also use `max-width` to clamp an element's growth! And, in a column, `min-height` and `max-height` work the same way.

## Exercises

### Sidebar layout

Time for another content + sidebar layout, but this time, with different constraints!

Here are the rules:

- Items should be horizontally centered
- The nav should be 1/3rd of the total space, but no more than 150px
- The main content should max out at 500px

```html
<style>
  .wrapper {
    display: flex;
  }

  nav {
    /* TODO */
    flex: 1;
    max-width: 150px;
  }

  main {
    /* TODO */
    flex: 2;
    max-width: 500px;
  }
</style>

<div class="wrapper">
  <nav></nav>
  <main></main>
</div>
```

**Solution:**

> Video skipped.

### Facebook-style layout

On their desktop application, Facebook has a 3-column layout. I've added some borders so we can see how the columns flex (as well as a blur, to protect the anonymity of my Facebook friends!):

It's a 3 column layout, and below a certain threshold, the left-hand navigation disappears. It's interesting how things scale, though!

See if you can recreate this effect in the playground below. The media query that hides the sidebar has already been applied.

For our version of it, the nav and sidebar should be the **same size**, and should range between 150px and 250px.

> More than meets the eye
>
> At first glance, this might not seem like a particularly challenging problem, but the devil is in the details.
>
> Specifically, watch what happens towards the end of the video, right after the left-hand sidebar disappears. Pay careful attention to how the two remaining columns resize as the viewport shrinks. **You can scrub through the video** to get a precise look.
>
> Honestly, this is a *surprisingly* complex exercise, involving some out-of-the-box thinking with `flex-shrink` and minimum content sizes. It's intended to be a terrific challenge, and I think it's super valuable even if you can't solve it (*especially* if you can't solve it, actually).
>
> In the solution video, we'll dig deep into how this works.

```html
<style>
  .wrapper {
    display: flex;
  }
  nav, aside.contacts {
    /* TODO */
    min-width: 150px;
    max-width: 250px;
    flex-shrink: 9999999;
    flex-basis: 250px;
  }
  main {
    /* TODO */
    flex: 1;
    flex-basis: 500px;
  }
  
  @media (max-width: 700px) {
    nav {
      display: none;
    }
  }
</style>

<div class="wrapper">
  <nav></nav>
  <main></main>
  <aside class="contacts"></aside>
</div>
```

**Solution:**

> Video skipped.

The code from the solution:

```css
.wrapper {
  display: flex;
}
nav, aside.contacts {
  min-width: 150px;
  max-width: 250px;
  flex-shrink: 9999999;
  flex-basis: 250px;
}
main {
  flex: 1;
  flex-basis: 500px;
}

@media (max-width: 700px) {
  nav {
    display: none;
  }
}
```

It's more common to use the `flex` shorthand, likely because it's what the specification recommends. Here's what that looks like:

```css
.wrapper {
  display: flex;
}
nav, aside.contacts {
  min-width: 150px;
  max-width: 250px;
  flex: 0 999999 250px;
}
main {
  flex: 1 1 500px;
}

@media (max-width: 700px) {
  nav {
    display: none;
  }
}
```

> Is “max-width” really necessary?
>
> Several students have asked: Do we really need to specify `max-width: 250px` on the two sidebars? The solution seems to work without it!
>
> It actually does make sense that it wouldn't be necessary in this case: we're setting its hypothetical size (via `flex-basis`) to 250px, and we haven't told it to grow (no `flex-grow`), so it doesn't have any reason to get bigger than 250px!
>
> In other words, we're constraining it (with `max-width`), but it isn't trying to push past that limit anyway!
>
> That said, in a real app, I'd probably add the `max-width` anyway. There may be some edge-cases where it can make a difference (eg. depending on the content within these columns), and a little redundancy never hurt!
