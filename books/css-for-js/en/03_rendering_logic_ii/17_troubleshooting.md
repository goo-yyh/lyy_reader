# Troubleshooting

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/17-troubleshooting

Unfortunately, it's very common to apply `position: sticky` to an element, only for nothing to happen; the element won't stick!

Let's look at some common reasons for this.

## A parent is hiding/managing overflow

This is probably the most common reason in a large, real-world application.

When we set `overflow` to `hidden`/`scroll`/`auto`, we create a scroll container. And when it comes to sticky positioning, elements stick *to the closest scroll container.*

Here's a concrete example of the problem:

```html
<style>
  main {
    /*
      Comment out this line to enable
      sticky positioning!
    */
  }
  header {
    position: sticky;
    top: 0;
  }
</style>

<main>
  <header>
    Sticky Header
  </header>
</main>
```

Because `<main>` sets `overflow: auto`, it creates a scroll container. The header will only stick *when scrolling within this scroll container.*

If we reduce the height and add a bunch of content, the scroll container has enough stuff to warrant a scrollbar. Try scrolling within the black box:

```html
<style>
  main {
    overflow: auto;
    max-height: 200px;
  }
  
  header {
    position: sticky;
    top: 0;
  }
</style>

<main>
  <header>
    Sticky Header
  </header>
  <p>
    Because the main tag has a max-height, the content inside that element won't fit. The 'overflow: auto' means that this container will have its own scrollbar, and the header will stick *within this context*.
  </p>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
  </p>
  <p>
    It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</main>
```

Here's how to think about it: `position: sticky` can only stick in one "context". If it's within a scroll container, it can only stick within that container.

Frustratingly, it doesn't have to be a direct parent, either — it might be a great-great-great-great-grandparent that sets `overflow: hidden`, maybe to remove an unwanted horizontal scrollbar!

**How do we figure out which element is the culprit?** Here's a snippet you can run in the browser devtools to figure it out:

```js
// Replace “.the-sticky-child” for a CSS selector
// that matches the sticky-position element:
const selector = '.the-sticky-child';

function findCulprits(elem) {
  if (!elem) {
    throw new Error(
      'Could not find element with that selector'
    );
  }

  let parent = elem.parentElement;

  while (parent) {
    const { overflow } = getComputedStyle(parent);

    if (['auto', 'scroll', 'hidden'].includes(overflow)) {
      console.log(overflow, parent);
    }

    parent = parent.parentElement;
  }
}

findCulprits(document.querySelector(selector));
```

You can copy/paste this snippet into the browser console, replacing `selector` with a CSS selector that matches your sticky element. It will crawl up the DOM tree looking for an ancestor with `overflow` set to either `auto`, `scroll`, or `hidden`.

**So how do we fix it, once we've found the culprit?**

- If the culprit uses
  
  overflow: hidden
  
  , we can switch to
  
  overflow: clip
  
  . Because
  
  overflow: clip
  
  doesn't create a scroll container, it doesn't have this problem!
- If the culprit uses
  
  auto
  
  or
  
  scroll
  
  , you
  
  might
  
  be able to remove this property, or push it lower in the DOM. This is a tricky problem, often without a quick solution. We saw an example of this sort of restructuring in the
  
  solution to the last exercise
  
  .

Later, in Module 5, we'll discuss some strategies for [removing horizontal scrollbars](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/13-scrollburglars). For now, just know that if sticky positioning isn't working, there's a good chance that an ancestor is managing overflow.

## The container isn't big enough

We saw an example of this in [Exercise 2 of the previous lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/16-sticky-exercises). A sticky element will only follow the viewport *as long as it remains inside its parent container.*

Make sure that your sticky element has room to move within its parent container.

## The sticky element is stretched

When using Flexbox or Grid, it's possible for a sticky element to be stretched along the cross-axis. This, in effect, makes it so that the element has no space to move in its parent container.

We haven't covered Flexbox yet, but if you're already familiar, you can see the problem and its solution in [this Module 4 lesson, under “Sticky Sidebar”](https://courses.joshwcomeau.com/css-for-js/04-flexbox/12-recipes).

## There's a thin gap above my sticky header!

If you intend for an element to sit right against the edge of the viewport, you might discover a thin 1px gap between the element and the edge in Chrome.

This is a rounding issue with fractional pixels. I've solved this issue by insetting the sticky element by a single pixel:

```css
header {
  position: sticky;
  top: -1px; /* -1px instead of 0px */
}
```
