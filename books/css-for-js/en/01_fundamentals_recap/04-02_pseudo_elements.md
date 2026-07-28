# Pseudo-elements

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04.02-pseudo-elements

Pseudo-elements are like pseudo-classes, but they don't target a specific state. Instead, they target "sub-elements" within an element.

For example, we can style the placeholder text in a form input with `::placeholder`:

```html
<style>
  input {
    font-size: 1rem;
  }
  input::placeholder {
    color: goldenrod;
  }
</style>

<label>
  Postal Code:
  <input
    type="text"
    placeholder="A1A 1A1"
  />
</label>
```

In terms of syntax, pseudo-elements use two colons instead of one (`::`), though some pseudo-elements also support single-colon syntax.

If we stop and think about it, something pretty interesting is happening here. We haven't explicitly created a `<placeholder>` element, but by adding the `placeholder` attribute to the `<input>` tag, a pseudo-element is created.

This is why they're called pseudo-*elements* — these selectors target elements in the DOM that we haven't explicitly created with HTML tags.

> **Placeholders and accessibility**
>
> You may have heard that placeholders are bad for accessibility and shouldn't be used.
>
> My personal opinion is that they're alright to use *when they're used properly*. The trouble is that many developers use them improperly.

## before and after

Two of the most common pseudo-elements are `::before` and `::after`.

Here's an example:

```html
<style>
  p::before {
    content: '→ ';
    color: deeppink;
  }
  
  p::after {
    content: ' ←';
    color: deeppink;
  }
</style>

<p>
  This paragraph has little arrows!
</p>
```

These pseudo-elements are added **inside the element**, right before and after the element's content. We could rewrite the above example like so:

```html
<style>
  .pseudo-pseudo {
    color: deeppink;
  }
</style>

<p>
  <span class="pseudo-pseudo">→ </span>
  This paragraph has little arrows!
  <span class="pseudo-pseudo"> ←</span>
</p>
```

There is no significant difference in terms of performance between these two examples. `::before` and `::after` are really just secret spans, nothing more. It's syntactic sugar.

In general, **we probably shouldn't use these two pseudo-elements.** In a vanilla HTML/CSS world, it can be helpful to "bundle" content in with a CSS selector. In the era of components, however, we have better ways of bundling content.

There are also some accessibility concerns with `::before` and `::after`. Some will try to vocalize the `content`. Others will ignore them entirely. This inconsistency is problematic.

That said, if the effect is entirely decorative (eg. colorful shapes), I believe it's fine to create them with an empty `content` string:

```html
<style>
  p::before {
    content: '';
    display: block;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: peachpuff;
    margin: 8px;
  }
</style>

<p>
  This paragraph has a decorative circle.
</p>
```
