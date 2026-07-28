# Flexbox Interactions

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/11-flex-interactions

So far, we've been discussing Flexbox on its own. Let's take a look at how Flexbox interacts with other properties and layout modes.

## Positioned flex children

What do you suppose happens when a flex child is given absolute or fixed positioning?

```html
<style>
  .row {
    display: flex;
  }

  .help-btn {
    flex: 1;
    position: fixed;
    right: 0;
    bottom: 0;
  }
</style>

<section class="row">
  <main>
    <!-- Stuff here -->
  </main>
  <div class="help-btn"></div>
</section>
```

We've put our `.help-btn` element in a bit of a bind, by asking it to participate in the flex layout (with `flex: 1`), but also giving it positioned layout (with `position: fixed`).

When there is a conflict between layout modes, **positioned layout always wins.** Our help button will become fixed to the bottom-right corner of the viewport, and the `.row` Flex container will ignore it, and act as though it only has one child (`<main>`).

As a general rule, elements can't participate in multiple layout modes at once. Either it's using flexbox, or it's using positioned layout. This is ultimately a very good thing, because CSS would be much more complicated if this wasn't true!

See for yourself — try adding various flex properties to `.row` (eg. `justify-content`, `flex-direction`…), and try deleting the `<div class="help-btn">` element. It shouldn't affect anything:

```html
<style>
  .row {
    display: flex;
  }

  .help-btn {
    flex: 1;
    position: relative;
    right: 0;
    bottom: 0;
  }
</style>

<section class="row">
  <main>
    Hello World
  </main>
  <div class="help-btn">?</div>
</section>
```

> What about relative positioning?
>
> An exception to this rule is relative positioning, but it's kind of a special case.
>
> When you give something relative positioning, you're instructing it to move based on its normal position. That normal position is "inherited" from whichever layout mode it happens to be rendered by.
>
> If you give a flex child relative positioning, that element is technically being rendered in two different layout modes, but they're compatible; the element is first laid out inside the flex container, and then transposed using top/left/right/bottom by positioned layout.
>
> Similarly, sticky positioning can also work in a flex container, though there is a bit of a "gotcha" there. We'll see it in the next lesson!

## Margin collapse

In Module 1, we learned about [margin collapse](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-margin-collapse-intro). When two block-level elements are adjacent or nested, their margins can overlap, or be absorbed.

*Margin collapse is exclusive to Flow layout.* It doesn't happen when elements are laid out inside a flexbox parent.

As the "original" layout mode of the web, Flow is built around documents, and margin collapse makes a lot of sense when documents are concerned. But when we're building layouts for dynamic web applications, collapsing margins don't make as much sense.

Here's a demo. Try changing `.column`'s "display" property to "block", and watch what happens with the margins!

```html
<style>
  .column {
    flex-direction: column
  }
  p {
    margin: 16px;
  }
</style>

<section class="column">
  <p>This is a paragraph.</p>
  <p>Because it's in a flex column, its margins won't collapse.</p>
  <p>This is a good thing, but it can be confusing.</p>
</section>
```

## Flexbox and z-index

Here's a bit of a riddle for you: can you tell why `z-index` appears to work in this example?

```html
<style>
  .wrapper {
    display: flex;
  }

  .first {
    z-index: 2;
    width: 100px;
    height: 100px;
    background: slateblue;
  }
  .second {
    /*
      Change z-index to 3, and watch
      the order flip! This happens
      even though these elements are
      not using Positioned layout.
    */
    z-index: 3;
    width: 100px;
    height: 100px;
    background: deeppink;
    margin-left: -25px;
    margin-top: 25px;
  }
</style>

<section class="wrapper">
  <div class="first"></div>
  <div class="second"></div>
</section>
```

It's curious, right? Both `.first` and `.second` are statically positioned. If we rely purely on render order, the pink box should sit above the blue one. And yet, because `.first` has `z-index: 2`, it floats above!

Earlier, we learned that the `z-index` property is used by the Positioned layout algorithm. It has no effect in Flow layout, which is why we need to add `position: relative` in order to set a `z-index`.

It turns out, however, that the Flexbox algorithm *also supports z-index*. If our element is being laid out with Flexbox, it uses `z-index` as if it was rendered with Positioned layout.

The same thing is true for CSS Grid; a child in Grid layout can use `z-index` without setting `position: relative`.

Remember, CSS is comprised of layout modes, and each layout mode decides what each property should do. Positioned, Flexbox, and Grid all implement support for z-index. Flow layout does not.

## Exercises

### Combining layout modes

While Flexbox is super powerful, there are certain things it can't do on its own.

Let's say we're trying to build this kind of UI:

Specifically, it has these constraints:

- Two equal width columns
- The container should be the height of the
  
  first column
  
  .
- The second column should scroll vertically, since it won't fit in the shorter container.

This is a tricky exercise!

```html
<style>
  section {
    display: flex;
    gap: 32px;
    border: 3px solid hotpink;
    overflow: hidden;
  }
  
  .col {
    flex: 1;
    padding: 16px;
  }
</style>

<section>
  <div class="col">
    <h1>Growing Column</h1>
    <p>This column will grow very tall indeed, whilst the adjacent one will be clamped to whatever height this one rests at!</p>
    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
  </div>
  
  <div class="col">
    <p>Here is a list of all the letters in the English language:</p>
    <ol>
      <li>Item A</li>
      <li>Item B</li>
      <li>Item C</li>
      <li>Item D</li>
      <li>Item E</li>
      <li>Item F</li>
      <li>Item G</li>
      <li>Item H</li>
      <li>Item I</li>
      <li>Item J</li>
      <li>Item K</li>
      <li>Item L</li>
      <li>Item M</li>
      <li>Item N</li>
      <li>Item O</li>
      <li>Item P</li>
      <li>Item Q</li>
      <li>Item R</li>
      <li>Item S</li>
      <li>Item T</li>
      <li>Item U</li>
      <li>Item V</li>
      <li>Item W</li>
      <li>Item X</li>
      <li>Item Y</li>
      <li>Item Z</li>
    </ol>
  </div>
</section>
```

**Solution:**

> Video skipped.

A common alternative solution is to use absolute positioning (Check out [an example from Poissoj](https://stackblitz.com/edit/js-fagkqf?file=index.html) and [another from Guglielmo](https://codepen.io/guglielmodanna/pen/bGqqPbG)).

These solutions work pretty well, but there is one small difference: the cursor has to be positioned over the list for scrolling to work. In the sticky solution, scrolling works anywhere within the pink box.
