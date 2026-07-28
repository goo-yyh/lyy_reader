# Recipes

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/12-recipes

Now that we've covered all of the theory when it comes to Flexbox, let's see how we can use it in some practical every-day examples!

If you prefer, you can treat these as exercises, and try to complete them before watching the videos. Totally up to you!

## Holy Grail layout

For a long time, the "Holy Grail" layout was simultaneously extremely common, and extremely difficult to implement correctly with the tools of the time (tables and floats).

Fortunately, Flexbox can handle it without any weird hacks!

Here's what we're going for:

Let's take a look at it!

> Video skipped.

## Sticky sidebar

It's common for a sidebar to use `position: sticky`, to follow the user as they scroll through an article.

Does this work within a Flex container?

At first glance, it appears not to:

```html
<style>
  .wrapper {
    display: flex;
  }

  nav {
    position: sticky;
    top: 0;
    height: fit-content;
  }

  main {
    flex: 1;
  }
</style>

<section class="wrapper">
  <nav class="box">
    <h2>Navigation</h2>
    <ul>
      <li>Section One</li>
      <li>Section Two</li>
    </ul>
  </nav>
  <main class="box">
    <p>This container contains random stuff to increase its height.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg" />
    <p>Normally, a blog post would exist in this container.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/dog-one-300px.jpg" />
    <p>This container contains random stuff to increase its height.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg" />
    <p>Normally, a blog post would exist in this container.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/dog-two-300px.jpg" />
  </main>
</section>
```

There is a way to make this work, however! Let's explore:

> Video skipped.

> An alternative approach
>
> We can also solve this problem by constraining the height of the `<nav>` element:
>
> ```css
> nav {
>   position: sticky;
>   top: 0;
>   height: fit-content;
> }
> ```
>
> This works because `height` overrides the default “stretch” alignment in Flexbox. The Flexbox can't stretch the `<nav>` to fill the parent container's height anymore. As a result, the `<nav>` element has a bunch of empty space below, and it can stick to the edge of the viewport as the user scrolls.
>
> This is a 100% acceptable solution, though it does feel a bit more complicated to me. Instead of tweaking the Flexbox algorithm to do what we want, we're forcing a conflict between size and alignment.
>
> It reminds me a bit of what I mentioned a couple of lessons ago: [it's easy to mistake familiarity for simplicity](https://courses.joshwcomeau.com/css-for-js/04-flexbox/04-grow-shrink-basis#an-alternative-solution).
>
> Most CSS developers are more comfortable with `height` than with Flexbox cross-axis alignment, and so it *feels* simpler to tweak `height` and not have to fuss with Flexbox. I would have felt this way, a few years ago.
>
> Ultimately, this is a personal-preference thing, and I'm not suggesting that one approach is better than the other. Some developers might be *very* comfortable with Flexbox, and yet still prefer the `height` approach. But I want to make sure you're not leaning on familiar CSS properties as a crutch, to avoid developing your Flexbox muscles. ❤️

## Overstuffed and centered

There are many ways to center an item in a container, like this cat image:

![A 300px-wide cat image centered within a 400px-wide container](../../images/05_flexbox_13_01_a_300px_wide_cat_image_centered_within_a_400px_wide_container.png)

What if we want it to stay centered *even if it exceeds its container?*

![A 300px-wide cat image centered within a 200px-wide container, sticking out from both ends evenly](../../images/05_flexbox_13_02_a_300px_wide_cat_image_centered_within_a_200px_wide_container_sticking_out_from_both_ends_evenly.png)

Give it a shot:

```html
<style>
  .wrapper {
    width: 40vw;
    display: flex;
    flex-direction: column;
  }
  img {
    display: block;
    width: 300px;
    margin-top: 16px;
    align-self: center;
  }
</style>

<section class="wrapper">
  <p>This is a cat:</p>
  <img src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg" />
</section>
```

Here's how I solved it:

> Video skipped.
