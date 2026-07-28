# Pseudo-classes

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04.01-pseudo-classes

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

There are [lots and lots of pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes), and we'll learn about many of them throughout this course. For now, though, let's pick a couple more.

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
> For most users, a button can be focused by clicking on it. Focus can then be moved between buttons by pressing “Tab” (to go forward) or “Shift” + “Tab” (to go backwards).
>
> On macOS, things work a bit differently, depending on the browser:
>
> - On Safari, clicking a button won't focus it. This is a known bug.
> - On certain versions of Firefox on macOS, “Tab” skips links, and only navigates between buttons and form fields.
> - On Safari, “Tab” skips buttons and links. You'll need to use “Option” + “Tab” (and “Option” + “Shift” + “Tab”) to tab between buttons
>
> Read more about [button focusing on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#clicking_and_focus). Alternatively, you can [configure Firefox and Safari to use common tab behaviour](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html).

> **Why do focus styles matter?**
>
> You may wonder why focus styles are necessary. Why is it helpful to know which element is focused?
>
> Focus styles are primarily useful for folks who don't use a "pointer-style" input device (like a mouse, a trackpad, or a finger on a touchscreen). For example, I built the foundations of this course platform without the use of a keyboard/mouse, due to a repetitive stress injury; initially, I did all of my navigation by voice, speaking "tab" into a microphone to move between focused elements. The focus styles show you where you are on the page, which element is selected.
>
> Fortunately, browsers do come with default focus styles. It varies by browser, but it's typically either a blue or dotted outline. We'll talk about focus outlines [later in the course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.03-focus-outlines).
>
> Please don't add `outline: none` to get rid of the focus outlines (unless you're replacing it with an even-more-prominent set of styles).
>
> We'll touch on accessibility concerns throughout this course. If you're looking to dive deeper into accessibility, I recommend [a11y.coffee](https://a11y.coffee/).

## checked

The `:checked` pseudo-class only applies to checkboxes and radio buttons that are "filled in". You can apply additional styles to indicate that the input is activated:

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

Browsers don't offer too much flexibility when it comes to checkboxes and radio buttons, but this neat trick lets you apply certain CSS properties depending on its status.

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
    margin-bottom: 40px;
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

**Here's how this works:** The `:last-child` pseudo-class will only select `<p>` tags which are the *final element within its container*. It needs to be the last child within its parent.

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
