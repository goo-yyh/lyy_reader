# Ordering

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/10-ordering

By default, Flexbox arranges its items based on their DOM order, the same way things work in Flow layout. But in Flexbox, we are given overrides to tweak that order.

There are several ways to accomplish this, but we'll focus primarily on `flex-direction`.

## Flipping flex-direction

We've seen how Flexbox has a `flex-direction` property: we use it to control whether our container's primary axis is vertical or horizontal.

There are two other values we can use as well:

- row-reverse
- column-reverse

As you might expect, this property flips the order so that they stack from last to first:

1

2

3

4

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row-reverse

flex-direction: column-reverse

flex-direction: row-reverse

Show axis labels

This works by swapping `flex-start` and `flex-end`; when working in English, a Flex row typically starts on the left and ends on the right. `flex-direction: row-reverse` flips this on its head.

This *does* have a surprising side-effect: things will appear right-aligned instead of left-aligned. This is because we aren't just changing the order of the *elements*, we're changing the *direction of the axis*. A reversed row starts on the right, and ends on the left (in a left-to-right language like English).

If we want to flip the order of children without changing their alignment, we can do so with `justify-content`:

```css
.row {
  flex-direction: row-reverse;
  justify-content: flex-end;
}
```

> Visual order only!
>
> When we flip the order of flex children, it's important to know that we're only changing things cosmetically.
>
> For users who navigate with the keyboard and/or use a screen reader, they'll still be going through items in the order laid out in the DOM / written in your HTML. `row-reverse` and `column-reverse` don't change anything for them.
>
> This can actually be a boon, as we'll see shortly. But it's worth keeping in mind, to make sure we don't accidentally make things worse for them.

## Other mechanisms

There are two other mechanisms we can use to control order:

- The
  
  order
  
  property, on individual children
- flex-wrap: wrap-reverse

`order` works similar to `z-index` — a child with `order: 2` will show up after a child with `order: 1`, but before a child with `order: 5`.

`flex-wrap: wrap-reverse` causes elements to wrap upwards rather than downwards.

In a world without CSS Grid, these methods would be worth exploring. Honestly, though, CSS Grid is a better tool for the job when we have complex ordering requirements. For that reason, we won't be looking at `order` or `flex-wrap: wrap-reverse` in this course.

## Exercises

### Table of contents

It's common for blog posts and online magazine articles to feature an index of the contents, with convenient links to hop to specific sections:

![A screenshot of a common 'blog post' layout, with the contents on the left and a table of contents on the right.](../../images/05_flexbox_10_01_a_screenshot_of_a_common_blog_post_layout_with_the_contents_on_the_left_and_a_table_of_contents_on_the_right.png)

With this kind of layout, by default, users will have to *tab through the entire article* before reaching the table of contents:

This seems backwards to me. The table of contents is there to help you skip quickly to a specific section. In books, for example, the table of contents is on the first page, not the last! It doesn't help anyone if they can only access it once they've navigated through the whole article.

Update the code below so that the table of contents comes first in the tab order.

**NOTE:** You can modify both the HTML and CSS in this one, don't feel like you need to stick exclusively to the styles!

> How to test?
>
> The easiest way to test the tab order is to double-click the **“Result”** heading just above the preview pane, and hit tab twice. Focus will move into the iframe, and you can progress through the interactive elements in order:
>
> **Not working for you?** If you're using macOS Safari, you'll either need to hold “Option” while you hit tab, or [configure your OS to use standard tab behaviour](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html). Older versions of macOS Firefox also needed this tweak, though I believe it's been fixed in recent versions.

```html
<style>
  .wrapper {
    display: flex;
    flex-direction: row-reverse;
    
  }
  main {
    flex: 1;
  }
  aside {
    min-width: 200px;
      }
  </style>

<div class="wrapper">
  <aside>
    <nav>
    <h2>Table of Contents</h2>
      <ul>
        <li>
          <a href="#heading-one">Heading One</a>
        </li>
        <li>
          <a href="#heading-two">Heading Two</a>
        </li>
        <li>
          <a href="#heading-three">Heading Three</a>
        </li>
      </ul>
    </nav>
  </aside>
  <main>
    <h2 id="heading-one">Heading One</h2>
    <p>Imagine if this was a <a href="">real blog post</a>, and this was <a href="">real content</a>!</p>
    <h2 id="heading-two">Heading Two</h2>
    <p>In order to keep this playground manageable, the content is going to be much shorter than it would be in a real-world scenario.</p>
    <h2 id="heading-three">Heading Three</h2>
    <p>I hope that makes sense!</p>
    <form>
      <h2>Join the newsletter!</h2>
      <label>
        Email:
        <input />
      </label>
      <button>Subscribe</button>
    </form>
  </main>
  
</div>
```

**Solution:**

> Video skipped.
