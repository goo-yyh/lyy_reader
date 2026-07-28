# Mental Model

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/02-mental-model

Let's start with the mental model I use for understanding CSS Grid.

In CSS Grid, our element's content box is sliced into rows and columns. The rows/columns don't have to be the same size, but they do have to be consistent. If a column is 250px wide, each cell in that column will share that width.

![A symmetrical grid with 2 columns and 3 rows](../../images/08_css_grid_02_01_a_symmetrical_grid_with_2_columns_and_3_rows.png)

![](../../images/08_css_grid_02_02_mark_good.svg)

Valid Grid

![An asymmetrical grid with 3 rows](../../images/08_css_grid_02_03_an_asymmetrical_grid_with_3_rows.png)

![](../../images/08_css_grid_02_04_mark_good.svg)

Valid Grid

![An asymmetrical grid with 3 rows](../../images/08_css_grid_02_05_an_asymmetrical_grid_with_3_rows.png)

![](../../images/08_css_grid_02_06_mark_bad.svg)

Invalid Grid

CSS Grid doesn't support zig-zag columns like this. Every cell in the same column needs to have the same width. The same is true for rows: every cell in the same row needs to have the same height.

We also can't end a row or column prematurely; If our grid has 2 columns and 3 rows, each column will have 3 cells. **This sort of thing is illegal:**

![The “holy grail” layout](../../images/08_css_grid_02_07_the_holy_grail_layout.png)

Every row needs to have the same number of columns (and vice-versa). We can't have a grid where the first row has 1 column, the second row has 2 columns.

But wait just a minute: how can this be illegal? Many common grid layouts require doing this sort of thing. The popular "Holy Grail" layout has columns that don't extend to the top or bottom of the grid:

![](../../images/08_css_grid_02_08_holy_grail.png)

To solve this apparent paradox, we'll need to dig a bit deeper into how CSS Grid works.

## Rows/columns are invisible markers

Every tangible object in the physical world can be broken down into a complex combination of atoms. A plastic bottle of water might be made up of hydrogen, oxygen, carbon, and sulfur.

Similarly, on the web, every layout can be broken down into a complex combination of divs, spans, sections, headers, buttons, etc.

The web is made up of boxes inside boxes inside boxes. If we were to add a red outline to every DOM node on the page, we expect to see a full representation of that page's structure.

For example, say we have an HTML table:

```html
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Axel Duproprio</td>
      <td>axel@gmail.com</td>
    </tr>
    <tr>
      <td>Beatrice Bouchard</td>
      <td>beatrice@gmail.com</td>
    </tr>
  </tbody>
</table>
```

We haven't talked much about tables in this course, but here's how it breaks down:

- Each
  
  tr
  
  element creates a new row
- Each
  
  th
  
  /
  
  td
  
  element creates a new cell
- All of those
  
  th
  
  /
  
  td
  
  elements will align neatly into columns

We can add an outline to every HTML element, and see the structure clearly:

```html
<style>
  * {
    outline: 1px solid red;
  }
</style>

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Axel Duproprio</td>
      <td>axel@gmail.com</td>
    </tr>
    <tr>
      <td>Beatrice Bouchard</td>
      <td>beatrice@gmail.com</td>
    </tr>
  </tbody>
</table>
```

CSS Grid is fundamentally different, because the structure happens *exclusively* in CSS. There are no DOM nodes that represent the rows or columns in CSS Grid. Instead, the rows and columns are invisible markers, tools that our HTML elements can use to position themselves.

**Rows and columns are like the lines painted on the ground in parking lots.** Drivers can use these lines to align their vehicles, but really they're just symbols. It's up to the driver to decide how to use them.

This has been very abstract, so let's put it in concrete terms. Here's how we'd set up a CSS Grid to recreate a “Holy Grail” layout:

![The “holy grail” layout](../../images/08_css_grid_02_09_the_holy_grail_layout.png)

It looks *almost* the same as that “illegal” grid structure we saw earlier, but with 1 critical difference—the first column stretches all the way from top to bottom:

![Close-up shot of the last image, with the annotation “column cuts through behind element”](../../images/08_css_grid_02_10_close_up_shot_of_the_last_image_with_the_annotation_column_cuts_through_behind_e.png)

The "parking lot" analogy works in a number of ways:

- Like the chaotic-evil driver who parks sideways and takes up 3 parking spots instead of 1, elements can choose to span multiple cells
- An HTML element can fit snugly in its assigned cell (like a truck that barely fits in the spot), or only a tiny part of it (like a Mini Cooper in an extra-wide spot)
- Cells can be totally empty! A parking lot with 50 spots might only have 1 car, in a seemingly-random spot
- A single grid cell can contain multiple children, like 3 motorcycles parked in the same spot.
  
  *

The thing that makes CSS Grid so powerful is that the grid structure can be *selectively ignored*. All kinds of cool layouts are made possible by this unique quirk, and we'll be exploring it throughout this module.

> Inset grids
>
> In the examples we've seen so far, 100% of the grid's content space is taken up by rows and columns. Technically, this isn't a requirement for CSS Grid.
>
> Let's suppose that we create a grid with 4 columns that are each 100px wide. If the container is larger than 400px, we'll wind up with some "dead space" at the end:
>
> ![A grid with extra space on the right](../../images/08_css_grid_02_11_a_grid_with_extra_space_on_the_right.png)
>
> In practice, we rarely want to take advantage of this feature. It's usually simpler if our grids do span the entire area. I'm mentioning it here just to give you an accurate mental model, *not* suggesting that you should structure your grids this way.
