# Masonry Grid with Columns

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/05-masonry-layout

## (Optional lesson)

In the previous lesson, we saw how CSS column layout can be used to implement "print" layouts, like books or magazine articles. But that's not all it can do: in this lesson, we'll see how it can be used to implement a *masonry layout*.

> A quick caveat
>
> Masonry layouts have historically been very tricky to pull off on the web. The approach discussed in this lesson is robust, but fairly limited; it won't work in many situations. These limitations are [discussed below](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/05-masonry-layout#limitations).

## What is masonry layout?

Made famous by sites like Pinterest and Unsplash, masonry layout is a way of stacking elements in an asymmetric grid, like this:

![A grid of photos, neatly interlaced](../../images/07_typography_and_media_05_01_a_grid_of_photos_neatly_interlaced.png)

This layout method is commonly used with images, because it allows us to create a seamless grid with elements of all different sizes. If we tried to recreate something like this with CSS Grid or Flexbox, we'd wind up with something much less appealing:

![A grid of photos, with huge gaps between each row](../../images/07_typography_and_media_05_02_a_grid_of_photos_with_huge_gaps_between_each_row.png)

Let's see how CSS columns allow us to create a masonry layout:

> Video skipped.

**Correction:** At 2:16, I say "letter-spacing", when I meant to say "line-height".

Here's the code playground from the video:

```html
<ul>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/night-sky.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/nasa-earth-shot.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/wall-art.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/article-image-balloons.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/article-image-standing.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/otter.jpg" />
    </a>
  </li>
</ul>
```

## Limitations

This method of creating a masonry layout is great, but it won't work in all circumstances.

For one thing, items are laid out from top to bottom:

![A grid of photos, with arrows showing them going from top to bottom, in columns](../../images/07_typography_and_media_05_03_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

This is incongruent with the path our eyes take over the elements. We generally view content on the web from side to side*, something like this:

![A grid of photos, with arrows showing them going from top to bottom, in columns](../../images/07_typography_and_media_05_04_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

If our content is unordered, this may not seem like a big deal, but it's important to remember that tab order is also affected. If these elements are interactive, the tab sequence looks like this:

It can be pretty jarring, especially when the masonry grid is tall enough not to fit in the viewport.

This has one more important ramification: if we dynamically add more items to the grid (eg. infinite scroll), they don't get added onto the end, as we'd expect. Instead, the elements are added to the final column, and everything is redistributed.

Here's how we expect it to process new items (new items indicated with a blue color + border):

![Demonstration of new items added to the bottom in a 3-column layout](../../images/07_typography_and_media_05_05_demonstration_of_new_items_added_to_the_bottom_in_a_3_column_layout.png)

…And here's how it actually processes new items:

![Demonstration of new items added to the right column in a 3-column layout](../../images/07_typography_and_media_05_06_demonstration_of_new_items_added_to_the_right_column_in_a_3_column_layout.png)

> Preserving order
>
> On his blog, Tobias Ahlin shares a [rather clever way](https://tobiasahlin.com/blog/masonry-with-css/) to use `order` and `:nth-of-type` pseudoclasses to better approximate a Masonry layout with Flexbox.
>
> It's definitely a heavier cognitive lift, but it can be a worthwhile approach if the order is important!

## The future

The good news is that browser vendors recognize that web developers want an easy way to implement masonry layouts, and they're working on it. Soon, we'll be able to use a special variant of CSS Grid that will let us create masonry rows:

```css
.container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: masonry;
}
```

This new variant is customizable, letting us easily control the order that elements are rendered in!

The bad news is that as I write this, [no browsers support this variant](https://caniuse.com/mdn-css_properties_grid-template-columns_masonry). Once it reaches mainstream support, I'll update this lesson.

In the meantime, if you need a pagination-safe masonry layout, I suggest using a JavaScript library. The most popular option is aptly named [Masonry.js](https://masonry.desandro.com/) (which has been [wrapped for React](https://github.com/eiriklv/react-masonry-component) and possibly other frameworks).
