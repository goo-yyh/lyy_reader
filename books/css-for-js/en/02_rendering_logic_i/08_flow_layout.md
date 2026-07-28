# Flow Layout

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout

When it comes to layout, CSS is more like a collection of mini-languages than a single cohesive language.

Every HTML element will have its layout calculated by a layout algorithm. These are known as *“layout modes”*, and there are 7 distinct ones.

We'll cover several layout modes in this course, including Positioned layout, “Flexible Box” layout (AKA Flexbox), and Grid layout (AKA CSS Grid). For now, though, let's focus on *Flow layout*.

Flow layout is the default layout mode. Everything we've seen so far has used Flow layout. A plain HTML document, with no CSS applied, uses Flow layout exclusively.

I like to think of Flow layout as the “Microsoft Word” layout algorithm. It's intended to be used for document type layouts.

There are two main element types in Flow layout:

- Block elements:
  
  things like headings, paragraphs, footers, asides. The chunks of content that make up a page.
- Inline elements:
  
  things like links, or a string of bold text. Generally, inline elements are meant to highlight bits of text, or elements within a block container.

Each HTML tag has a default type. `<div>` and `<header>` are block elements, `span` and `<a>` are inline elements.

We can toggle any particular element with the `display` property:

```css
/* Transform a particular <a> tag from `inline` to `block`: */
a.nav-link {
  display: block;
}
```

(There's also a third value, `inline-block`, which is a sort of fusion between the two types. We'll learn about it towards the end of this lesson.)

It's no coincidence that `block` and `inline` align with the directions we were speaking about earlier. In flow layout, block elements stack in the block direction, and inline elements stack in the inline direction.

It's more than just direction, though. Each `display` value comes with its own behaviour, its own rules. Let's look at them in turn:

## Inline elements don't want to make a fuss

If you've ever tried to adjust the positioning or size of an inline element, you've likely been confounded by the fact that a bunch of CSS properties just don't work.

For example, this snippet will have no effect:

```css
strong {
  height: 2em;
}
```

You can picture inline elements as go-with-the-flow-type folks. They don't want to inconvenience anyone by pushing any boundaries. They're like polite dinner-party guests who sit exactly where they're assigned.

You *can* shift things in the inline direction with `margin-left` and `margin-right`, since that pushes it around in the *inline* direction, but you can't give it a `width` or `height`. When it comes to layout, an inline element is where it is, and there's not much we can do about it.

> Replaced elements
>
> There's an exception to this rule: *replaced elements*.
>
> A replaced element is one that embeds a "foreign" object. This includes:
>
> - <img />
> - <video />
> - <canvas />
>
> These elements are all technically inline, but they're special: they *can* affect block layout. You can give them explicit dimensions, or add some `margin-top`.
>
> How do we reconcile this? I have a trick. I like to pretend that it's a foreign object within an inline wrapper. When you pass it a width or height, you're applying those properties *to the foreign object*. The inline wrapper still goes with the flow.

## Block elements don't share

When you place a block level element on the page, its content box greedily expands to fill the entire available horizontal space.

A heading might only need 150px to contain its letters, but if you put it in an 800px container, it will expand to fill 800px of width.

```html
<style>
  h2 {
    border: 2px dotted;
  }
</style>

<h2>
  Hello World
</h2>
```

What if we force it to shrink down to the minimum size required for the letters? We can do this with the special width keyword `fit-content`*:

```html
<style>
  h2 {
    width: fit-content;
    border: 2px dotted;
  }

  .box.red {
    width: 50px;
    height: 25px;
    background: red;
  }
</style>

<h2>
  Hello World
</h2>
<div class="box red"></div>
```

Even though there's plenty of space left on that first row, the red box sits underneath our heading. The `h2` does *not* want to share any inline space.

In other words, elements that are `display: block` will stack in the block direction, regardless of their size.

## Inline elements have “magic space”

In the [box model lesson](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/04-the-box-model), we learned about the different ways we can increase space around an element: we can change its content size, we can add padding, we can thicken the border, or increase the margin.

Inline elements are a bit sneaky, though.

Here's an example of an image with a fixed size of 300×300 pixels, sitting in a plain ol' div. Using your browser's devtools, take a look at the image and its div:

![Cat licking itself](../../images/02_rendering_logic_i_08_01_cat_licking_itself.jpg)

You'll notice something peculiar… The image is taking up the correct size, 300×300, but the parent has a slightly larger height:

The image is 300px tall, but its parent `<div>` is 306px tall. Where are those extra few pixels coming from?? It's not padding, it's not border, it's not margin…

The reason for this extra “magic space” is that the browser treats inline elements as if they're typography. It makes sense that with text, you'd want a bit of extra space, so that the lines in a paragraph aren't crammed in too tightly.

There are two ways we can fix this problem:

1. Set images to
  
  display: block
  
  — if you're noticing this problem, there's a good chance your images aren't interspersed with text, so setting them to display as blocks makes sense.
2. Set the
  
  line-height
  
  on the wrapping div to
  
  0
  
  :

![A screenshot of the developer tools, showing how `line-height: 0` fixes the problem](../../images/02_rendering_logic_i_08_02_a_screenshot_of_the_developer_tools_showing_how_line_height_0_fixes_the_problem.png)

This space is proportional to the height of each line, so if we reduce the line height to 0, this “magic space” goes away. Because our container doesn't contain any text, this property has no other effect.

### Space between inline elements

There's another unrelated way that inline elements have a bit of extra spacing. Take a look at this example; notice that there are gaps between the 3 images:

```html
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
```

This space is caused by the **whitespace between elements**. If we squish our HTML so that there are no newlines or whitespace characters between images, this problem goes away:

```html
<!--
  This is exactly the same HTML,
  but without any whitespace
-->
<img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/><img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/><img
  src="https://courses.joshwcomeau.com/cfj-mats/placekitten-100.jpg"
  width="100"
  alt="Cat photo"
/>
```

This happens because HTML is *space-sensitive*, at least to an extent. The browser can't tell the difference between whitespace added to separate words in a paragraph, and whitespace added to indent our HTML and keep it readable.

How do we solve this problem? Well, it turns out that this issue is specific to Flow layout. Other layout modes, like Flexbox, ignore whitespace altogether. So, the simplest thing is to switch the container to use Flexbox. We'll learn all about Flexbox in [Module 4](https://courses.joshwcomeau.com/css-for-js/04-flexbox/01-hello-world).

## Inline elements can line-wrap

Inline elements have one pretty big trick up their sleeves; they can line-wrap.

This paragraph features a multi-line `<strong>` tag:

This is a paragraph with **some very bolded words in it**.

Unlike block elements, an inline element can produce shapes other than boxes*. Firefox accurately reports on the situation:

![screenshot of Firefox devtools showing a highlighted box wrapping around a line.](../../images/02_rendering_logic_i_08_03_screenshot_of_firefox_devtools_showing_a_highlighted_box_wrapping_around_a_line.png)

This helps explain why certain CSS properties aren't available for inline elements. What would it even mean to increase the vertical margin on a shape like this?

It's worth noting that it's still considered "one shape". If we add a border, we can see that we don't get 2 discrete rectangles, but rather a single rectangle cut in half and repositioned:

```html
<style>
  strong {
    border: 2px solid;
  }
</style>

<p>
  This is a paragraph with <strong>some very bolded words in it</strong>.
</p>
```

**I like to think of it like a sushi roll.** We have one long strip of text, and it's chopped up into individual bite-sized lines before being presented.

## The deal with inline-block

One of the most confusing things about Flow layout is the Frankenstein `display: inline-block` value. Honestly, it took a few tries before I truly understood what it was / how it worked.

**Here's how I've grown to think about it:** An `inline-block` element is a block-level element that can be placed in an inline context. You know the expression *“a wolf in sheep's clothing”*? We can think of `inline-block` as *“a block in inline's clothing”*.

In terms of layout, it's treated as an inline element. We can drop it in the middle of a paragraph, without totally borking the layout. But *internally*, it acts much more like a block element.

Let's look at an example:

```html
<style>
  strong {
    color: white;
    background-color: red;
    width: 100px;
    margin-top: 32px;
    text-align: center;
  }

  strong:hover {
    transform: scale(1.2);
  }
</style>

<p>
  <strong>Warning:</strong> Alpaca may bite.
</p>
```

**Try removing the `display: inline-block` declaration to see the difference.**

In this example, we've set our `<strong>` to be inline-block. Because this tag is now secretly a block-level element, it has access to the *full universe* of CSS. Usually, properties like `width` and `margin-top` have no effect on an inline element, but they *do* work on inline-block elements.

We've effectively turned our `strong` element into a block element, as far as *its own* CSS declarations are concerned. But from the *paragraph's* perspective, it's an inline element. It lays it out as an inline element, in the inline direction beside the text.

In many ways, `inline-block` allows us to have our cake and eat it too. It's the best of both worlds! It's too good to be true!

Predictably, however, there's a catch.

### Inline-block doesn't line-wrap

It's said that all architects will at some point design a chair. Similarly, many front-end developers will at some point build a flashy link component. On my blog, I used to have this nifty hover effect:

Hello World

Hello World

(Hover over the “Hello World” text to see the effect.)

This effect is only shown on large screens, and only on hover (not focus). Here's a recording, for folks who can't trigger it:

This is a neat effect, but it relies on CSS properties like `clip-path`, properties that don't work with inline elements. In order for this to work, we need to switch to `display: inline-block`.

**Here's the big downside with inline-block:** It disables line-wrapping.

This might not seem like a big tradeoff, but consider what happens when we try to use this on longer-length links:

![A comparison of inline-block and inline links. The inline-block causes a 2-line paragraph to split awkwardly across 3 lines](../../images/02_rendering_logic_i_08_04_a_comparison_of_inline_block_and_inline_links_the_inline_block_causes_a_2_line_paragraph_to_split_awkwardly_across_3_lines.png)

Because the link can't line-wrap, it forces the *entire link* onto the next line, adding an awkward gap.

You may be tempted to pick really-short link text, to avoid this problem, but that would be a mistake; descriptive link text is [important for accessibility](https://www.a11yproject.com/posts/2019-02-15-creating-valid-and-accessible-links/). Therefore, we should only use effects like this when the links aren't part of a paragraph (eg. navigation links).

> Building this link effect
>
> If you're curious about how this effect was created, we'll learn how to build a similar effect towards the end of this course (It's an [exercise in Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.04-exercises#rising-nav-link), using the [`clip-path` property](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08-clip-path)).
