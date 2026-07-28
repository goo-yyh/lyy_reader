# Fixed Positioning

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/13-fixed

Fixed position is a close cousin to absolute positioning. The main difference is that it's even more rebellious: it can *only* be contained by the viewport. It doesn't care about containing blocks.

The main advantage of fixed-position elements is that they're immune to scrolling.

For example, here's a help button that sticks in the bottom-right corner regardless of scroll position:

```html
<style>
  .help-btn {
    position: fixed;
    right: 32px;
    bottom: 32px;
  }
</style>

<button class="help-btn">
  Help
</button>
```

When you scroll in the “Result” pane, the button doesn't budge. It's cemented in place.

In many ways, “fixed” can be thought of as *spicy absolute*. It's very similar in principle — it's taken out-of-flow and positioned according to some sort of parent boundary — but the boundary it uses is different. Instead of the closest non-static ancestor, it listens to the *“initial containing block”*, a box the size and position of the viewport?.

Many of the tips and tricks we learned for absolute positioning will work here as well: for example, a fixed element can be centered on the screen using the [same party trick](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/03-centering-trick#absolute-centering). This is perfect for overlays like modals:

```html
<style>
  .modal {
    /*
      For this party trick, we need:
      - Position absolute or fixed
      - All sides set to '0'
      - explicit dimensions
      - auto margins
    */
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 85%;
    height: 200px;
    margin: auto;
  }
</style>

<div>
  <div class="modal-backdrop"></div>
  <div class="modal">Hello World</div>
</div>
<p>Background text</p>
```

Try switching `.modal` from `position: fixed` to `position: absolute`, and then scroll the page to see the difference!

> Fixed without anchor points?
>
> Here's a question for you: what do you suppose happens if we remove the "anchor points" (`top`, `left`, `right`, and `bottom`) for a fixed-position element?
>
> Well, let's give it a shot! Below, you'll find a playground anchored to the bottom right corner. Try removing the `right` and `bottom` properties:
>
> ```html
> <style>
>   .help-btn {
>     position: fixed;
>     /* 👇 Remove these two properties */
>     right: 32px;
>     bottom: 32px;
>   }
> </style>
>
> <div class="wrapper">
>   <button class="help-btn">
>     Help
>   </button>
> </div>
> ```
>
> Here's what you should see:
>
> If we don't set an anchor point, **they sit in their in-flow position**. If this element wasn't `position: fixed`, it would sit in the top-left corner of its parent element, `.wrapper`. This behavior is consistent with absolute positioning.
>
> Amazingly, though, fixed positioning still works! When we scroll the “Result” pane, the box stays locked in place!
>
> This is mostly a curiosity, but it can be useful in certain situations, when we want to "inherit" an in-flow position while still remaining fixed in place.

## Incompatibility with certain CSS properties

Certain CSS properties, when applied to an ancestor, will mess with fixed positioning.

For example, if an ancestor (parent, grandparent, …) uses the `transform` property, it stops being locked to the viewport:

```html
<style>
  .container {
    margin: 50px;
    border: solid hotpink;
    /*
      This property breaks
      fixed positioning on
      ALL descendants:
    */
    transform: translate(1px, 1px);
  }

  .fixed {
    position: fixed;
    top: 0;
  }

  /*
    Artificially boost the size of the
    "body", so that the frame can be
    scrolled.
  */
  html, body {
    height: 125%;
  }
</style>

<div class="container">
  <button class="fixed">
    ☹️ I'm not really fixed
  </button>
</div>
```

**Here's what's happening here:** By applying a transform to `.container`, it becomes the containing block for this fixed-position child. As a result, it functions like an absolutely-positioned child.

The same thing happens when we use the `filter` CSS property, as well as the `will-change` property:

```html
<style>
  .container {
    margin: 50px;
    border: solid hotpink;
    will-change: transform;
  }

  .fixed {
    position: fixed;
    top: 0;
  }

  html, body {
    height: 125%;
  }
</style>

<div class="container">
  <!-- Notice all the layers! -->
  <div>
    <div>
      <div>
        <button class="fixed">
          ☹️ I'm not really fixed
        </button>
      </div>
    </div>
  </div>
</div>
```

(I realize we haven't seen `transform`, `filter`, or `will-change` yet, but rest assured, we'll cover them in depth in Module 8 and Module 9!)

You can read more about this curious behaviour on [Eric Meyer's blog](http://meyerweb.com/eric/thoughts/2011/09/12/un-fixing-fixed-elements-with-css-transforms/).

### Diagnosing the problem

Frustratingly, this issue often pops up in large and complex applications. There might be 15-20 ancestors above our fixed-position element; do we have to check *all* of them??

I've created a short snippet that can help us automatically find the culprit:

```js
// Replace “.the-fixed-child” for a CSS selector
// that matches the fixed-position element:
const selector = '.the-fixed-child';

function findCulprits(elem) {
  if (!elem) {
    throw new Error(
      'Could not find element with that selector'
    );
  }

  let parent = elem.parentElement;

  while (parent) {
    const {
      transform,
      willChange,
      filter,
    } = getComputedStyle(parent);

    if (
      transform !== 'none' ||
      willChange === 'transform' ||
      filter !== 'none'
    ) {
      console.warn(
        '🚨 Found a culprit! 🚨\n',
        parent,
        { transform, willChange, filter }
      );
    }
    parent = parent.parentElement;
  }
}

findCulprits(document.querySelector(selector));
```

To use this snippet, copy/paste it into the browser console. It will log out any ancestors that set one of the troublesome CSS properties. You'll have an opportunity to practice in the exercise below.

In Chrome, you can right-click the returned element and select "Open in Elements pane" to view that element in context. To fix the issue, there are a couple of options:

1. You can try to remove or replace the troublesome CSS property (eg. for
  
  filter: drop-shadow
  
  , you can use
  
  box-shadow
  
  instead).
2. If you can't change the CSS, you can
  
  use a portal
  
  , like we saw in the previous lesson, or otherwise find a way to move the fixed element to a different container.

> Beware of iframes!
>
> If you try to use this snippet for an exercise in this course platform, or on a tool like Codepen, you may hit that *“Could not find element with that selector”* error.
>
> This happens because the element in question is rendered *within an iframe*. The playground embeds an entirely separate HTML document within it, and it has its own DOM and JavaScript environment.
>
> To solve for this, we need to select the correct environment before running the snippet. Here's how we can do this in Chrome:
>
> In Firefox, it can be toggled by clicking this icon:
>
> ![Screenshot of the Firefox devtools](../../images/03_rendering_logic_ii_10_01_screenshot_of_the_firefox_devtools.png)
