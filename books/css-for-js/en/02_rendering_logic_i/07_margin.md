# Margin

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/07-margin

Finally, the third in our trinity: *margin*. Margin increases the space *around* an element, giving it some breathing room. As we saw earlier, margin is "personal space".

In some ways, margin is the most amorphous and mysterious. It can do wacky things, like pull an element outside a parent, or center itself within its container.

Let's see if we can shed some light on this wily property!

## Syntax

The syntax for margin looks an awful lot like padding:

```css
.spaced-box {
  margin: 20px;
}

.asymmetrically-spaced-box {
  margin: 20px 10px;
}

.individually-specified-box {
  margin-top: 10px;
  margin-left: 20px;
  margin-right: 30px;
  margin-bottom: 40px;
}
.logical-box {
  margin-block-start: 20px;
  margin-block-end: 40px;
  margin-inline-start: 60px;
  margin-inline-end: 80px;
}
```

We learned about [shorthand properties](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/05-padding) a couple lessons back, so we won't revisit them here. Pop back if you need a refresher!

## Negative margin

With padding and border, only positive numbers (including 0) are supported. With margin, however, we can drop into the negatives.

A negative margin can pull an element outside its parent:

```html
<style>
  .pink.box {
    margin-top: -32px;
    margin-left: -32px;
  }
</style>

<main>
  <div class="pink box"></div>
</main>
```

Negative margins can also pull an element's sibling closer:

```html
<style>
  .pink.box {
    margin-bottom: -32px;
  }
  .neighbor {
    margin-left: 16px;
  }
</style>

<main>
  <div class="pink box"></div>
  <div class="neighbor"></div>
</main>
```

Interesting, right? The top `.pink.box` has a negative *bottom* margin, and the result is that its sibling is *pulled up*, and overlaps the pink box.

It's easy to fall into the trap of thinking that margin is exclusively about changing the selected element's position. Really, though, it's about changing *the gap between elements*. Negative margin shrinks the gap below an element, causing the next element to scoot up closer.

Finally, negative margin can affect the position of *all siblings*. Check out what happens when we apply negative margin to the *first box* in a series:

```html
<style>
  .lifted.box {
    border-color: deeppink;
    margin-top: -24px;
  }
</style>

<main>
  <div class="lifted box"></div>
  <div class="box"></div>
  <div class="box"></div>
</main>
```

The interesting thing is those two black boxes: **they "follow" the deep pink box up.**

When we use margin to tweak an element's position, we might also be tweaking every subsequent element as well. This is different from other methods of shifting an element's position, like using `transform: translate` (which we'll cover later on).

If you're keen to learn more about the intricacies of negative margin, check out this [in-depth article](http://www.quirksmode.org/blog/archives/2020/02/negative_margin.html) by Peter-Paul Koch.

## Auto margins

Margins have one other trick up their sleeve: they can be used to center a child in a container.

Watch what happens when we set an element's left and right margin to `auto`:

```html
<style>
  .content {
    width: 50%;
    margin-left: auto;
    margin-right: auto;
  }
</style>

<main>
  <section class="content">
    Hello World
  </section>
</main>
```

If we inspect this element in our devtools, we see that the browser has applied an equal amount of margin on either side of the element:

![A screenshot of the above playground, with yellow boxes showing margin](../../images/02_rendering_logic_i_07_01_a_screenshot_of_the_above_playground_with_yellow_boxes_showing_margin.png)

![A screenshot of the browser's box-model inspector, showing 85px of margin on either side](../../images/02_rendering_logic_i_07_02_a_screenshot_of_the_browser_s_box_model_inspector_showing_85px_of_margin_on_either_side.png)

The `auto` value seeks to fill the *maximum available space*. It works the same way for the `width` property, as we'll discover shortly.

When we set both `margin-left` and `margin-right` to `auto`, we're telling them each to take up as much space as possible. Like a game of Hungry Hungry Hippos, both sides try to gobble up all of the free space around the element. They're evenly-matched, though, so neither side wins; they always end in a draw.

If you take the free space around an element and distribute it evenly on both sides, you wind up centering that element. This is a happy byproduct of this mechanism!

Two caveats:

- This only works for horizontal margin.
  
  Setting top/bottom margin to
  
  auto
  
  is equivalent to setting it to
  
  0px
  
  *
  
  .
- This only works on elements with an explicit width
  
  . Block elements will naturally grow to fill the available horizontal space, so we need to give our element a
  
  width
  
  in order to center it.

> Outdated?
>
> You may be wondering if this technique for centering is outdated, now that we have modern layout rendering modes like Flexbox and Grid.
>
> The answer is “no”, but it's a bit nuanced.
>

>
> Flexbox and Grid are both powerful tools for managing layout, and we'll learn all about them soon. These properties are applied to a container, and affect all children.
>
> The nice thing about the auto-margin trick is that it can be selectively applied to a single child in a container.
>
> For example, let's say we're building a blog. Our article has a bunch of headings and paragraphs and images, and we want them to be laid out normally. But we want pull-quotes to be centered.
>
> We could apply Flexbox or Grid to the parent, but we'd be affecting *all* of the other stuff in that container. There are some [crafty ways](https://courses.joshwcomeau.com/css-for-js/07-css-grid/15-full-bleed) we could work around that with Grid, but it would be a lot of fussing around.
>
> The auto-margin trick can be slapped on to any existing layout, and it works like a charm.
>
> Ultimately, they're different tools, and they're useful in different situations. By learning about them all, you'll never be caught trying to hammer in a screw, or screwing in a nail.
