# Horizontal Overflow

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14.2-horizontal-overflow

So far, all of the examples we've seen involve *vertical* overflow. But what if we want data to overflow in the alternative direction?

For example: let's say we have a collection of images, and we want the user to be able to scroll horizontally:

![](../../images/03_rendering_logic_ii_13_01_horizontal_overflow.gif)

Images are inline by default. Like words in a paragraph, they line-wrap when they can't all fit. The `overflow` property on its own won't help us:

```html
<style>
  .wrapper {
    border: 3px solid;
  }

  .wrapper img {
    width: 32%;
  }
</style>

<div class="wrapper">
  <img
    alt="Cat licking itself"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
  />
  <img
    alt="Curious cat with bright blue background"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg"
  />
  <img
    alt="Majestic white cat with piercing blue eyes"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-three-300px.jpg"
  />
  <img
    alt="The grumpiest cat you've ever seen"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg"
  />
</div>
```

How can we instruct the container to *not* linewrap, and instead to leave the content in a single line? The `white-space` property has got our back:

```html
<style>
  .wrapper {
    overflow: auto;
    border: 3px solid;
    /* The secret ingredient: */
    white-space: nowrap;
  }

  .wrapper img {
    width: 32%;
  }
</style>

<div class="wrapper">
  <img
    alt="Cat licking itself"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
  />
  <img
    alt="Curious cat with bright blue background"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg"
  />
  <img
    alt="Majestic white cat with piercing blue eyes"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-three-300px.jpg"
  />
  <img
    alt="The grumpiest cat you've ever seen"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg"
  />
</div>
```

`white-space` is a property that lets us tweak how words and other inline/inline-block elements wrap. By setting it to `nowrap`, we instruct the container to never break lines. That, in tandem with `overflow: auto`, allows us to achieve a horizontally-scrollable element.

We'll learn more about the `white-space` property in Module 6, when we talk about [text wrapping](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/03-text-overflow).

> white-space: nonsense
>
> You might be wondering: why is `nowrap` smushed together? Why isn't it `no-wrap`, like all other multi-word CSS keywords?
>
> There isn't a good reason. The CSSWG? has [labeled it a mistake in the language](https://wiki.csswg.org/ideas/mistakes).
>
> Here's an easy way to remember this peculiarity: it's like the word “nonsense”. It's not “non-sense”, after all.
