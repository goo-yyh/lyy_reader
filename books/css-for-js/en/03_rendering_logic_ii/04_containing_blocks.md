# Containing Blocks

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/04-containing-blocks

In CSS, every HTML element has a “containing block”. A containing block is a rectangle that forms the bounds of the element's container.

In Flow layout, elements are contained by their parents. For example, this paragraph is contained by its parent `<section>`:

```html
<style>
  .container {
    width: 200px;
    border: 5px solid;
    padding: 16px;
  }
</style>

<section class="container">
  <p>Hello World!</p>
</section>
```

To be precise: the paragraph is contained by a “containing block” the size and shape of the parent element's *content box*:

![diagram showing the containing block](../../images/03_rendering_logic_ii_04_01_diagram_showing_the_containing_block.svg)

Flow layout uses containing blocks to figure out where on the screen to place the element.

When it comes to absolute positioning, however, containing blocks work a little bit differently.

When we set the position of an element using `top` / `left` / `right` / `bottom`, we're positioning the element **based on the element's containing block.** If our element sets `top: 0; left: 0`, the element will be nestled in the top-left corner of the containing block.

The million-dollar question is this: *how is an absolute element's containing block calculated?*

Unlike in Flow layout, absolutely-positioned elements aren't necessarily contained by their direct parent. They're a bit like **rebellious teenagers** in this way. They won't necessarily pay any attention to their parents.

Here's an example of an absolute element ignoring its parent:

```html
<style>
  .parent {
    width: 200px;
    height: 150px;
    border: 5px solid;
  }

  .rebellious-teenager {
    position: absolute;
    bottom: 0px;
    left: 0px;
    background: deeppink;
    width: 50px;
    height: 50px;
    border-radius: 50%;
  }
</style>

<div class="parent">
  <div class="rebellious-teenager"></div>
</div>
```

Here's what's going on: **Absolute elements can only be contained by *other* elements using Positioned layout.** This is a really important point, and a really common source of confusion.

If we add `position: relative` to the `.parent` class, it flips the child's containing block. It will now be contained by the parent:

```html
<style>
  .parent {
    /* The magic property: */
    position: relative;

    width: 200px;
    height: 150px;
    border: 5px solid;
  }

  .rebellious-teenager {
    position: absolute;
    bottom: 0px;
    left: 0px;
    background: deeppink;
    width: 50px;
    height: 50px;
    border-radius: 50%;
  }
</style>

<div class="parent">
  <div class="rebellious-teenager"></div>
</div>
```

Here's how the algorithm works: When deciding where to place an absolutely-positioned element, it crawls up through the tree, looking for a Positioned ancestor. The first one it finds will provide the containing block.

**What if it doesn't find one?** In many of the examples we've seen so far, there aren't any Positioned ancestors.

In this case, the element will be positioned according to the **“initial containing block”**. This is a box the size of the viewport, right at the top of the document.

Here's another example. Our box is placed in a Russian-nesting-dolls-type collection of boxes. It only pays attention to the closest `relative` ancestor:

```html
<style>
  .block {
    padding: 16px;
    border: 2px solid silver;
  }

  .relative.block {
    position: relative;
    border-color: black;
  }

  .pink-box {
    position: absolute;
    top: 0px;
    right: 0px;
    background: deeppink;
    width: 50px;
    height: 50px;
  }
</style>

<div class="block">
  <div class="relative block">
    <div class="block">
      <div class="block">
        <div class="pink-box"></div>
      </div>
    </div>
  </div>
</div>
```

It doesn't matter how many parent elements are wrapping the child, it will ignore all of them until it finds a `position`. It doesn't have to be `relative`, as seen here, but it has to use Positioned layout. `absolute`, `fixed`, and `sticky` will also work.

One last quick point: **the pink box ignores the padding of the containing block.** It sits right up against the border, even though each of these boxes has `16px` of padding. The way to think about this: padding is used in Flow layout calculations, and absolute elements are taken out-of-flow. Those rules don't apply.
