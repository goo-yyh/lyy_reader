# Block and Inline Directions

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/03-cardinality

The web was built for displaying inter-linked documents. A lot of CSS mechanics and terminology are inherited from the print world.

Let's take a written sheet of paper as an example:

![A sheet of paper showing the lyrics to “The Fresh Prince of Bel-Air”, written across several paragraphs, with the title “Will's Story”.](../../images/02_rendering_logic_i_03_01_a_sheet_of_paper_showing_the_lyrics_to_the_fresh_prince_of_bel_air_written_across_several_paragraphs_with_the_title_will_s_story.png)

English is a left-to-right language, meaning that the words are placed side-by-side, from left to right. Individual words are combined into *blocks*, like headings and paragraphs.

Pages are constructed out of blocks, placed one on top of the other. When a new paragraph is added to the page, it's inserted below the previous block element.

In other words, English documents have two "directions": the page consists of vertically-oriented blocks, made up of horizontally-oriented words:

![The same page as earlier, but with animated annotations. Labels show the block direction (vertical) and the inline direction (horizontal).](../../images/02_rendering_logic_i_03_02_the_same_page_as_earlier_but_with_animated_annotations_labels_show_the_block_direction_vertical_and_the_inline_direction_horizontal.png)

![](../../images/02_rendering_logic_i_03_03_block_label.png)

![](../../images/02_rendering_logic_i_03_04_pink_box_1.png)

![](../../images/02_rendering_logic_i_03_05_pink_box_2.png)

![](../../images/02_rendering_logic_i_03_06_pink_box_3.png)

![](../../images/02_rendering_logic_i_03_07_pink_box_4.png)

![](../../images/02_rendering_logic_i_03_08_inline_label.png)

![](../../images/02_rendering_logic_i_03_09_purple_circle_1.png)

![](../../images/02_rendering_logic_i_03_10_purple_circle_2.png)

![](../../images/02_rendering_logic_i_03_11_purple_circle_3.png)

![](../../images/02_rendering_logic_i_03_12_purple_circle_4.png)

![](../../images/02_rendering_logic_i_03_13_purple_circle_5.png)

![](../../images/02_rendering_logic_i_03_14_purple_circle_6.png)

![](../../images/02_rendering_logic_i_03_15_purple_circle_7.png)

![](../../images/02_rendering_logic_i_03_16_purple_circle_8.png)

CSS builds its sense of direction based on this system. It has a block direction (vertical), and an inline direction (horizontal).

Here's an easy way to remember the directions, for horizontal languages:

- Block direction is like lego blocks: they stack together one on top of the other.
- Inline direction is like people standing
  
  in-line
  
  ; they stand side by side, not one on top of the other.

![Illustration of people waiting in line, as if at a bank or store.](../../images/02_rendering_logic_i_03_17_illustration_of_people_waiting_in_line_as_if_at_a_bank_or_store.png)

> In this course, we're going to focus on horizontally-written languages. Vertically written languages on the web are rare; even Han-based languages that are traditionally written vertically (like Chinese, Japanese, and Korean) are often written horizontally on the web.
>
> We'll also mainly focus on left-to-right languages like English. We'll pick up a few tidbits about right-to-left languages like Arabic, but for the most part, it's beyond the scope of this course.
>
> You can learn more about different writing modes in this [wonderful article by Jen Simmons](https://24ways.org/2016/css-writing-modes/).

## Logical properties

Earlier, we learned about ["built-in" styles](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance) — these are the rules that each browser comes with out-of-the-box, defined in the user-agent stylesheet.

Here are the built-in styles for `p` tags, in Chrome:

```css
p {
  display: block;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
}
```

You may not have seen `margin-block-start` before, but can you figure out what it means from context? Can you figure out why Chrome chose to use these properties, instead of a standard `margin` property?

Give it some thought, and then click the button to continue:

These properties are equivalent to the 4 cardinal directions: `margin-top`, `margin-bottom`, `margin-left`, and `margin-right`.

`margin-block` refers to the vertical axis. `margin-block-start` refers to the top, since block elements are stacked top-to-bottom. Similarly, `margin-inline-start` refers to the left edge, since "inline" is the horizontal direction, and words are placed left-to-right.

Why use these alternatives? Because not all languages are left-to-right, top-to-bottom. If you were to switch your browser's language to Arabic, `margin-inline-start` would add spacing to the right instead of to the left, since Arabic is a right-to-left language.

These alternatives are known as *logical properties*. It's not just margin: there are logical variants for padding, border, and overflow as well.

There are still a few kinks around some of the shorthand variants (eg. `margin-block` instead of `margin-block-start`), but the properties we've seen are [supported in all major browsers](https://caniuse.com/css-logical-props).

Learn more about [logical properties on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties).

Note that we're speaking purely in terms of *directions* at this point. It's no coincidence that the `display` property can be set to `block` and `inline`, but *we're not actually talking about those values yet*; for now, the important takeaway is that content is structured along a block axis and an inline axis, just like a real-world document.

### When should we use logical properties?

Logical properties are intended to *entirely replace* their conventional alternatives. In the future, we might all write `margin-inline-start` instead of `margin-left`!

That said, it's hard to overcome inertia. I'll be honest, I still reach for `margin-left` out of habit. 😅

The main selling point for logical properties is *internationalization*. If you want your product to be available in a left-to-right language like English *and* a right-to-left language like Arabic, you can save yourself a lot of trouble by using logical properties.

The main argument against using logical properties is browser support. Now, to be clear, browser support for logical properties is [very good](https://caniuse.com/css-logical-props)—at the time of writing, 98% of devices support them. But there are some noticeable gaps, including Internet Explorer 10 and 11, Opera Mini, and relatively-recent versions of Safari.

In this course, we'll primary use conventional properties like `margin-left`, but if you're starting a new project, I'd encourage you to give logical properties a shot!
