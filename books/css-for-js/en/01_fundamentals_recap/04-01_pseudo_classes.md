# Pseudo-classes

Let's say we have a button, and we want to change its text color when we hover over it.

We can do this with the `:hover` pseudo-class:

```html
<style>
  button:hover {
    color: blue;
  }
</style>

<button>Hover over me!</button>
```

Pseudo-classes let us apply a chunk of CSS based on an element's current state. In this case, we're adding a blue text color when the element is hovered.

This is similar to `onMouseEnter` / `onMouseLeave` events in JavaScript, but with built-in state management. If we were to do this in JS, we'd need to register event listeners, but we'd also need to manage the state somehow, to know if the element is *currently* being hovered.

As a result, CSS makes this kind of thing much simpler!

CSS defines [many pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes). The following examples cover focus, selection state, and an element's position among its siblings.

## focus

HTML comes with interactive elements like buttons, links, and form inputs. When we interact with one of these elements (either by clicking on it or tabbing to it), it becomes focused. It'll capture keyboard input, so we can type into a form field or press "Enter" to follow a link.

The `:focus` pseudo-class allows us to apply styles exclusively when an interactive element has focus:

```html
<style>
  button:focus {
    border: 2px solid royalblue;
    background: royalblue;
    color: white;
  }
</style>

<button>Hello</button>
<button>world</button>
<button>!</button>
```

Try focusing the buttons one by one to activate the `:focus` styles.

> **How to navigate by keyboard**
>
> Press “Tab” to move forward through focusable controls and “Shift” + “Tab” to move backward. Browser and operating-system preferences can change which controls participate in sequential focus navigation. Safari also does not focus a button when it is clicked, by design; keyboard focus behavior should be tested separately from pointer behavior. See MDN's notes on [button focus](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#clicking_and_focus).

> **Why do focus styles matter?**
>
> You may wonder why focus styles are necessary. Why is it helpful to know which element is focused?
>
> Focus styles are essential for people who navigate without a pointer, including keyboard, switch-device, and voice-control users. The visible indicator shows which element will receive the next keyboard action. Do not remove the browser outline unless you replace it with an equally clear indicator.
>
> Browsers provide a default focus indicator, although its exact appearance varies. Custom focus styles should remain clearly visible against adjacent colors and should work in every interaction state.
>
> Please don't add `outline: none` to get rid of the focus outlines (unless you're replacing it with an even-more-prominent set of styles).
>
> Accessible focus behavior is part of the component's functionality, so verify it with both keyboard and pointer input.

## checked

The `:checked` pseudo-class matches checked radio buttons and checkboxes, as well as selected `<option>` elements. You can apply additional styles to reflect that state:

```html
<style>
  input:checked {
    width: 24px;
    height: 24px;
  }
</style>

<h1>Pizza Toppings</h1>
<br />
<label>
  <input type="checkbox" />
  Avocado
</label>
<br />
<label>
  <input type="checkbox" />
  Broccoli
</label>
<br />
<label>
  <input type="checkbox" />
  Carrots
</label>
```

Native checkboxes and radio buttons accept a limited set of visual properties. For a simple accent-color change, prefer the `accent-color` property; for a fully custom control, preserve its semantics, focus indicator, and keyboard behavior.

## first/last child

Pseudo-classes aren't just for states like hover/focus/checked! They can also help us apply *conditional logic.*

For example, let's suppose we have a set of paragraphs within a `<section>`:

```html
<style>
  body {
    background-color: silver;
  }
  section {
    padding: 24px;
    background-color: white;
  }
  p {
    margin-bottom: 1em;
  }
</style>

<section>
  <p>This is a paragraph!</p>
  <p>This is another paragraph!</p>
  <p>
    What do you know, it's a third
    paragraph!
  </p>
</section>
```

There's quite a lot of space under that final paragraph... Why isn't it symmetrical??

The problem here is this rule:

```css
p {
  margin-bottom: 1em;
}
```

This rule is meant to add space between each paragraph, but it *also applies to the final paragraph*. We can see this in the devtools:

![Screenshot showing the margin on the final paragraph](../../images/01_fundamentals_recap_04_margin_on_last_paragraph.png)

As we'll learn in the next module, that orange rectangle represents *margin*. And we don't want that bottom margin to apply to that final paragraph!

Here's how we can fix it:

```html
<style>
  p {
    margin-bottom: 1em;
  }
  p:last-child {
    margin-bottom: 0;
  }
</style>

<section>
  <p>This is a paragraph!</p>
  <p>This is another paragraph!</p>
  <p>
    What do you know, it's a third
    paragraph!
  </p>
</section>
```

**Here's how this works:** `p:last-child` matches a `<p>` only when that element is also the last child of its parent. Resetting its bottom margin removes the extra space after the final paragraph.

Similarly, the `:first-child` pseudo-class will match the first child within a parent container. For example:

```html
<style>
  li:first-child {
    color: red;
  }
</style>

<ul>
  <li>Apple</li>
  <li>Banana</li>
  <li>Carrot</li>
  <li>Durian</li>
</ul>
```

> **What about :first-of-type and :last-of-type?**
>
> In addition to `:first-child` and `:last-child`, we also have `:first-of-type` and `:last-of-type`. They're *almost* identical, but they have one critical difference.
>
> `:first-of-type` depends on the *type* of the HTML tag.
>
> For example, let's suppose we have the following setup:
>
> ```html
> <style>
>   p:first-child {
>     color: red;
>   }
> </style>
>
> <section>
>   <h1>Hello world!</h1>
>   <p>This is a paragraph!</p>
>   <p>This is another paragraph!</p>
> </section>
> ```
>
> The first child within the parent `<section>` tag is an `<h1>`. Our `p:first-child` is looking for situations where a *paragraph* is the first child within a parent container. It doesn't work in this case.
>
> But, if we switch the selector to `p:first-of-type`, it *does* work:
>
> ```html
> <style>
>   p:first-of-type {
>     color: red;
>   }
> </style>
>
> <section>
>   <h1>Hello world!</h1>
>   <p>This is a paragraph!</p>
>   <p>This is another paragraph!</p>
> </section>
> ```
>
> The `:first-of-type` pseudo-class ignores any siblings that aren't of the same type. In this case, `p:first-of-type` is going to select the first *paragraph* within a container, regardless of whether or not it's the first *child*.
