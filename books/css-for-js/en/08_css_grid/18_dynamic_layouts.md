# Dynamic Layouts

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/18.01-new-layout-possibilities

Sticking with the artist portfolio example from the previous lesson, let’s suppose we have this card design:

![A big yellow pufferfish](../../images/08_css_grid_18_01_a_big_yellow_pufferfish.jpg)

Bret’s Dead Fish

I created this render for the Animation Design module in my upcoming course, Whimsical Animations. The fish is a nod to Bret Victor’s talk, “Stop Drawing Dead Fish”, which is referenced in the course.

This looks alright on its own, but something funky happens when we put it in a grid:

Notice that the images are different widths? The fish image, for example, is much wider than the final supercomputer image. What’s going on here? 🤔

Well, let’s take a look at the CSS. The four cards are arranged in a two-column grid (which shrinks to a one-column grid on smaller screens):

```css
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;

  @media (max-width: 32rem) {
    grid-template-columns: 1fr;
  }
}
```

We’re populating this top-level grid with four `<article>` cards. Each card declares its own two-column grid:

```css
.grid article {
  display: grid;
  grid-template-columns: 2fr 1fr;
}
```

The goal here is for the image to take up the lion’s share of the space within each card, since that’s the important part (the point of an artist’s portfolio, after all, is to showcase the art!). **But the `fr` unit is designed to be flexible;** it will *try* to match the requested ratio, but it’ll adapt based on the content.

**This is actually a very good thing.** We *could* force the image column to be a fixed size, but we wouldn’t like the results:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    
    @media (max-width: 32rem) {
      grid-template-columns: 1fr;
    }
  }
  .grid article {
    display: grid;
    
    /* 👇 This is the change 👇 */
    grid-template-columns: 66% 1fr;
  }
</style>

<div class="grid">
  <article>
    <img
      alt="A big yellow pufferfish"
      src="/img/thumb-fish.jpg"
    />
    <div class="content">
      <h2>Bret’s Dead Fish</h2>
      <p>
        I created this render for the Animation Design module in my upcoming course, Whimsical Animations. The fish is a nod to Bret Victor’s talk, “Stop Drawing Dead Fish”, which is referenced in the course.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="two white sneakers with pink details and a shiny sparkly rainbow"
      src="/img/thumb-sneakers.jpg"
    />
    <div class="content">
      <h2>Big Shoes To Fill</h2>
      <p>
        In this piece, I tried to create my own sneaker design, taking
        inspiration from the Air Force Ones I’ve been wearing for most of
        my adult life. Topographically, shoes are a really weird shape, so
        this was a good challenge!
      </p>
    </div>
  </article>
  <article>
    <img
      alt="three colorful guitar pedals, with foot controls and knobs"
      src="/img/thumb-guitar-pedals.jpg"
    />
    <div class="content">
      <h2>Guitar Pedalboard</h2>
      <p>
        Over the past few years, I’ve been getting back into music
        production, and have started collecting effect pedals. This render
        is my attempt to create my own pedal designs. The middle one is
        meant to look a bit like Zoidberg.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="A very complicated machine with a plane-style throttle, a piano keyboard, radar, a bunch of sliders and knobs, and so much more"
      src="/img/thumb-machine.jpg"
    />
    <div class="content">
      <h2>Infinite Supercomputer</h2>
      <p>
        I spent more time than I’d care to admit creating an enormous
        machine in Blender, full of weird knobs and sliders and extras. The
        goal was to produce a completely ridiculous cockpit-style panel.
      </p>
    </div>
  </article>
</div>
```

On certain viewport sizes, the cards simply aren’t large enough to devote ⅔rds of the available space to the image *and* still contain the text content. If we force that column to have a fixed size, the text could wind up overflowing:

![Screenshot showing the fourth card. The machine image is nice and wide, but the text column is spilling beyond the right edge of the card](../../images/08_css_grid_18_02_screenshot_showing_the_fourth_card_the_machine_image_is_nice_and_wide_but_the_te.png)

So, the flexibility we get from the `fr` unit is a good thing. **The problem is that each card is doing its own internal calculation.** The heading in the first card (“Bret’s Dead Fish”) is made up of small words, so it can fit comfortably in a narrow column. But the final card’s heading (“Infinite Supercomputer”) requires quite a bit more room.

**If you’ve worked with CSS for a while, you’ve probably gotten stuck in cul-de-sacs like this.** One of the hardest problems in CSS is when *siblings* need to be aware of each other inside nested / complex layouts.

**Miraculously, subgrid offers a solution to these sorts of problems.** Check this out:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 2fr 1fr);
    
    @media (max-width: 32rem) {
      grid-template-columns: 2fr 1fr;
    }
  }
  .grid article {
    grid-column: span 2;
    display: grid;
    grid-template-columns: subgrid;
  }
</style>

<div class="grid">
  <article>
    <img
      alt="A big yellow pufferfish"
      src="/img/thumb-fish.jpg"
    />
    <div class="content">
      <h2>Bret’s Dead Fish</h2>
      <p>
        I created this render for the Animation Design module in my upcoming course, Whimsical Animations. The fish is a nod to Bret Victor’s talk, “Stop Drawing Dead Fish”, which is referenced in the course.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="two white sneakers with pink details and a shiny sparkly rainbow"
      src="/img/thumb-sneakers.jpg"
    />
    <div class="content">
      <h2>Big Shoes To Fill</h2>
      <p>
        In this piece, I tried to create my own sneaker design, taking
        inspiration from the Air Force Ones I’ve been wearing for most of
        my adult life. Topographically, shoes are a really weird shape, so
        this was a good challenge!
      </p>
    </div>
  </article>
  <article>
    <img
      alt="three colorful guitar pedals, with foot controls and knobs"
      src="/img/thumb-guitar-pedals.jpg"
    />
    <div class="content">
      <h2>Guitar Pedalboard</h2>
      <p>
        Over the past few years, I’ve been getting back into music
        production, and have started collecting effect pedals. This render
        is my attempt to create my own pedal designs. The middle one is
        meant to look a bit like Zoidberg.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="A very complicated machine with a plane-style throttle, a piano keyboard, radar, a bunch of sliders and knobs, and so much more"
      src="/img/thumb-machine.jpg"
    />
    <div class="content">
      <h2>Infinite Supercomputer</h2>
      <p>
        I spent more time than I’d care to admit creating an enormous
        machine in Blender, full of weird knobs and sliders and extras. The
        goal was to produce a completely ridiculous cockpit-style panel.
      </p>
    </div>
  </article>
</div>
```

**How cool is this??** 🤯

In the original version, the parent grid was a one-column layout (on smaller screens), and it contained a bunch of independent grids. In this new version, the *parent* grid holds the two-column layout:

![The grid from the playground above, showing that each card has an image which is 95.85px wide and a text column that is 96.15px wide](../../images/08_css_grid_18_03_the_grid_from_the_playground_above_showing_that_each_card_has_an_image_which_is.png)

In the original version, the parent grid was a two-column layout, with each card assigned to a grid cell. In this new version, the parent grid grows to *four* columns:

![The grid from the playground above, showing that the two image columns (1 and 3) are the same size at 67px. The second column is 73px, and the final column is 96px.](../../images/08_css_grid_18_04_the_grid_from_the_playground_above_showing_that_the_two_image_columns_1_and_3_ar.png)

Each `<article>` will span two of these columns (`grid-column: span 2`), and inherits the column definitions from the parent (`grid-template-column: subgrid`).

**As a result, the grid can dynamically react to content changes.** Try erasing the word “Supercomputer” in the playground above and notice how the columns readjust!

**As a result, the grid can dynamically react to content changes.** If that final card (“Infinite Supercomputer”) had a shorter title, the whole grid would rearrange, shrinking the text columns and allowing more of the images to be shown.

Honestly, I’m not really used to thinking about layouts like this. Before subgrid, I might’ve solved this problem by picking a very narrow fixed width for the image column, so that there was always enough space for the text column. This would ensure that the layout never breaks, but remember, the goal of a portfolio is to display as much of the images as possible! Subgrid allows us to adapt to the content dynamically, so that we can produce the best possible UI in various contexts.

**This is where subgrid truly shines, in my opinion.** By extending the grid downwards, it means that we can allow siblings to become responsive to each other, in a way that hasn’t been possible until now. ✨
