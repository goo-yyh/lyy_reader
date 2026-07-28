# Combinators

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04.03-combinators

When you think about it, the humble `<a>` tag has a lot of different hats to wear. The same element needs to handle navigation links in a header, as well as inline links in an article.

What if we wanted to *only* style navigation links? Well, we could do that using a **combinator**:

```html
<style>
  nav a {
    color: red;
    font-weight: bold;
  }
</style>

<nav>
  <a href="">Home</a>
  -
  <a href="">Shop</a>
</nav>

<p>
  Hello world! You might be interested in reading <a href="">an article</a>!
</p>
```

By putting a space between `nav` and `a`, we're combining two selectors in a very specific way: we're saying that the styles should only apply to `a` tags that are *nested within* `nav` tags. The first two links in the snippet qualify, but the last one doesn't.

The term “combinator” refers to a character that combines multiple selectors. In this case, the space character combines `nav` and `a` to create a **descendant selector**.

The descendant selector will apply to all descendants, no matter how deeply nested they are. For example, the anchor tags will still work even if they're inside a list:

```html
<style>
  nav a {
    color: red;
    font-weight: bold;
  }
</style>

<nav>
  <ul>
    <li>
      <a href="">Home</a>
    </li>
    <li>
      <a href="">Shop</a>
    </li>
  </ul>
</nav>
```

In CSS, we can differentiate between *children* and *descendants*. Think of a family tree: a child is only one level down from the parent. A descendant might be 1 level down (child), 2 levels down (grandchild), 3 levels down…

What if we only want to target children, and not deeper descendants?

Here's an example using another combinator. Take a minute and poke at it. I'll explain what's going on in the video below.

```html
<style>
  li {
    margin-bottom: 8px;
  }
  
  .main-list > li {
    border: 2px dotted;
  }
</style>

<ul class="main-list">
  <li>Salt</li>
  <li>Pepper</li>
  <li>
    Fruits & Veg:
    <ul>
      <li>Apple</li>
      <li>Banana</li>
      <li>Carrots</li>
    </ul>
  </li>
</ul>
```

> Video skipped.

**Note:** This video was recorded using an earlier version of the code playground. The code is the same, but there are some aesthetic differences.
