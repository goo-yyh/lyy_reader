# :has

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/13-has

If you spend time in front-end developer communities, you’ve probably heard some excited chatter about the `:has` pseudo-class.

Honestly, I wasn’t sure how useful it would be for me. I mostly work with React, which means I tend not to use complex selectors; I can do all the complex stuff in JS, after all! It didn’t really seem like the benefits of this new CSS feature would really be relevant for me.

In the summer of 2024, I spent a few months rebuilding my blog, and I made a point of trying to use as many new CSS features as I could. **And my goodness, I was wrong about `:has`.** It’s an *incredibly* handy utility, even in a CSS-in-JS context!

In this lesson, I'll introduce you to `:has` and share some of the most interesting real-world use cases I’ve found so far, along with some truly mindblowing experiments.

## The basics

All of the CSS selectors we’ve seen in this course have worked in a “top down” fashion.

For example, by separating multiple selectors with a space, we can selectively style a *child* based on its *parent*:

The `:has` pseudo-selector works in a “bottom up” fashion; it allows us to style a *parent* based on its *children:*

```html
<style>
  /*
    Style all <p> tags that contain
    at least 1 <a> tag:
  */
  p:has(a) {
    outline: 4px dashed hotpink;
    outline-offset: 4px;
    border-radius: 1px;
  }
</style>

<p>
  This paragraph includes <a href="/">an anchor
  tag, commonly known as a “link”</a>. As a
  result, it is given a dashed outline.
</p>

<p>
  By contrast, this paragraph does not contain
  a link, and so it does not receive an outline.
</p>
```

This might not seem like a big deal, but it opens *so many interesting new doors.* Over the past few months, I’ve had one epiphany after another, moments where I went *“Woah, that means I can do **this??**”*

## Browser support

Before we get to all the cool demos, we should briefly talk about browser support. `:has` is supported in all 4 major browsers, starting from:

- Safari 15.4, introduced in March 2022
- Chrome/Edge 105, introduced in August 2022
- Firefox 121, introduced in December 2023

As I write this in December 2024, `:has` is at ~94% browser support. You can [view current browser support data](https://caniuse.com/css-has) on caniuse.

Honestly, 94% isn’t a slam-dunk when it comes to browser support… That means roughly 1 in 16 people are using an unsupported browser!

Fortunately, most of the use cases I’ve found for `:has` are optional “nice-to-have” bonuses, so it’s not really a big deal if they don’t show up for everyone. And in other cases, we can use [feature queries](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/19-feature-queries) (discussed in Module 5) to provide fallback CSS.

## Styling based on states

On my blog’s new [“About Josh” page](https://www.joshwcomeau.com/about-josh), I use a “bento box” layout containing a bunch of little cards. Some of these cards have clickable children:

For folks who navigate with a keyboard, however, the experience was a bit more funky. Some of the children dynamically change size, leading to curious focus outlines like this:

To solve this problem, I moved the focus outline to the parent container. Here’s what it looks like now:

This solves our problem, and I think it also looks pretty nice!

Let’s dig into how this works. Here’s roughly what the HTML looks like:

```html
<div class="bento-card">
  <p>
    I'm
    <button>188cm</button>
    tall.
  </p>
</div>
```

In the past, I might’ve solved this by making the whole `.bento-card` container a `<button>`, but this isn’t a good idea. Cramming so much stuff into a button would introduce several usability and accessibility issues; for example, users can't click-and-drag to select text inside buttons!

Fortunately, we can keep our nice semantic markup and accomplish our goals with `:has`:

```css
.bento-card:has(button:focus-visible) {
  outline: 2px solid var(--color-primary);
}

/* Remove the default button focus outline */
.bento-card button {
  outline: none;
}
```

When `.bento-card` contains a focused button, we add an outline to it. The outline is applied to the parent `.bento-card`, rather than to the button itself.

I'm removing the default focus outline from the button, to prevent double focus indicators. **This is something we should be very cautious about.** In fact, our solution isn’t yet complete, since we also need to provide a fallback experience for folks using older browsers.

Here’s what that looks like:

```css
@supports selector(:has(*)) {
  .bento-card:has(button:focus-visible) {
    outline: 2px solid var(--color-primary);
  }

  .bento-card button {
    outline: none;
  }
}
```

In this updated version, the outline modifications will only be applied for folks who visit using modern browsers. If someone is using a legacy browser, none of this stuff will apply, and they’ll see the standard focus outlines. Even though it’s a little funky, I think it’s a reasonable fallback experience.

I'm also taking a little shortcut here: rather than test for the specific selector I'm using (`.bento-card:has(button:focus-visible)`), I'm instead using the smallest valid `:has` selector, `:has(*)`. The browser won't actually try and *resolve* the selector we supply, so it doesn’t matter which elements are selected. `@supports` works by looking at the syntax and establishing whether it's valid or not.

> Why not use `:focus-within`?
>
> We recently learned about [the :focus-within pseudo-class](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.02-focus-within), which lets us select an element containing a focused descendant. We could use it to solve this problem as well:
>
> ```css
> .bento-card:focus-within {
>   outline: 2px solid var(--color-primary);
> }
> ```
>
> The `:focus-within` pseudo-class has been around much longer than `:has`, and so it has [significantly better browser support](https://caniuse.com/?search=focus-within). Seems like a better approach, no?
>
> There are two reasons why I prefer `:has` in this situation:
>
> 1. :focus-within
>
>   matches the
>
>   :focus
>
>   state,
>
>   not
>
>   the
>
>   :focus-visible
>
>   state. This means that the outline will show even for users who click the button using a mouse. There is no
>
>   :focus-visible-within
>
>   .
> 2. I don’t want to show the focus outline when
>
>   any
>
>   descendant is focused, I only want it to apply when a
>
>   button
>
>   is focused. Some of the cards contain focusable links:
>
> If I used `:focus-within`, it wouldn't be clear to the user *which* interactive child is actually focused!
>
> Ultimately, `:focus-within` can be useful, but it’s a pretty coarse tool. We have much finer control using `:has`.

### Another state-based example

CSS has dozens and dozens of pseudo-classes beyond `:focus-visible`, and we can use any of them to apply CSS conditionally with `:has`!

Let’s look at another example from my blog. Here’s a custom form control I use in a couple of places. I call it an “X/Y Pad”:

X:

0.00

Y:

0.00

(*This is an interactive element!* You can click and drag the handle to change the X/Y values. For keyboard users, you can focus the handle and use the arrow keys.)

Notice that while you drag/adjust the handle, *the container* changes color! The code looks something like this:

```html
<style>
  .xy-pad {
    --dot-color: gray;
  }
  .xy-pad:has(.handle:active),
  .xy-pad:has(.handle:focus-visible), {
    --dot-color: var(--color-primary);
  }
</style>

<div class="xy-pad">
  <svg>
    <!-- Dotted background here -->
  </svg>

  <button class="handle"></button>
</div>
```

The `:active` pseudo-class is applied when a button is being clicked and held. While the user is dragging the handle, our `:has` selector matches, and we change the value of a CSS variable, `--dot-color`.

Additionally, I've added a secondary selector with `:focus-visible`, so that keyboard users get the same treatment.

The `--dot-color` CSS variable is used in several places, for the borders and lines and dots. The dots themselves are dynamically generated as a bunch of SVG circles:

```jsx
<circle fill="var(--dot-color)">
```

## Global detection

**This is maybe the coolest use-case I've found so far.** We can use `:has` as a sort of global event listener.

For example, suppose we’re building a modal/dialog component. When the modal is open, we want to disable scrolling on the page. We can do this by applying some CSS to the `<html>` tag:

```css
/* Scrolling disabled while this is set: */
html {
  overflow: hidden;
}
```

Here’s how I would have solved this in the past, using a JS framework like React:

```js
// Register a side-effect that runs whenever `isOpen` changes:
React.useEffect(() => {
  if (isOpen) {
    // Save the current value for `overflow`,
    // so that we can restore it later:
    const { overflow } =
      document.documentElement.getComputedStyle();

    // Apply the new value to disable scrolling:
    document.documentElement.style.overflow = "hidden";

    // Register a cleanup function that undoes this work,
    // when `isOpen` flips back to `false`:
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }
}, [isOpen]);
```

Don’t worry if you’re not familiar with React effects. The point here is that this is a really clunky way to solve this problem!

We can solve this in a much nicer way with `:has`:

```css
html:has([data-disable-document-scroll="true"]) {
  overflow: hidden;
}
```

If the HTML contains an element that sets this data attribute, *no matter where it is in the DOM*, we’ll apply `overflow: hidden`.

Inside our `Modal` component, we’ll trigger it by conditionally setting the data attribute:

```jsx
function Modal({ isOpen, children }) {
  return (
    <div
      data-disable-document-scroll={isOpen}
    >
      {/* Modal stuff here */}
    </div>
  );
}
```

*How friggin’ cool is that??* The instant our modal opens, this data attribute gets flipped to `"true"`, which means our `:has` selector becomes fulfilled, and scrolling becomes disabled. If this data attribute flips back to `"false"`, or if the element itself is removed from the DOM, scrolling will automatically be restored. ✨

This example uses React, but we can leverage the same trick in a vanilla JavaScript context. Here’s a quick sketch:

```js
function toggleModal(isOpen) {
  const element = document.querySelector('...');
  element.dataset.disableDocumentScroll = isOpen;
}
```

> What about performance?
>
> You might be wondering about the performance implications of this strategy. With `:has` on the root HTML tag, doesn't that mean that the browser would have to inspect the *entire DOM* in order to tell if the condition is met or not?
>
> I decided to test this using the new [“Selector Stats” feature](https://developer.chrome.com/docs/devtools/performance/selector-stats) in the Chrome devtools. I ran it on a blog post that uses `:has`.
>
> On that page, with more than 2500 DOM nodes, this selector took an average of 0.1 milliseconds (0.0001 seconds) to resolve. I took this measurement on one of the slowest computers I've ever used in my life, a $100 Intel Celeron laptop that struggles with things like displaying images. The result was more than 10x faster on my 2021 MacBook Pro.
>
> Browsers are *really good* at doing style recalculation. This isn't something we need to worry about. 😄

### JavaScript-free Dark Mode

Jen Simmons discovered that we can use this trick to create a JavaScript-free “Dark Mode” toggle. Here’s an example:

```html
<style>
  /* Default (light mode) colors: */
  body {
    --color-text: black;
    --color-background: white;
  }

  /* Dark mode colors: */
  body:has(#dark-mode-toggle:checked) {
    --color-text: white;
    --color-background: black;
  }
</style>

<!-- Somewhere in the DOM: -->
<input id="dark-mode-toggle" type="checkbox">
<label for="dark-mode-toggle">
  Enable Dark Mode
</label>
```

When the user clicks the checkbox, the `:checked` pseudo-class is applied to it, which causes our `:has` selector to match. We overwrite the baseline CSS variables with new dark-mode ones, and the theme is effectively swapped!

To be clear, Dark Mode is a [surprisingly complicated thing](https://www.joshwcomeau.com/react/dark-mode?from=platform), and this approach isn’t really a complete implementation (for example, it doesn’t save/restore the user’s preferred option, or inherit the default theme from the operating system). Plus, I wouldn’t want a core piece of functionality to depend on a CSS feature with only ~94% support. But still, it’s friggin’ cool that we can add a “Dark Mode” toggle with only a single CSS rule and no JS!

You can read more about this approach, and see lots of other cool examples, in [Jen’s wonderful blog post](https://webkit.org/blog/13096/css-has-pseudo-class/).

## The missing selector

So far, all of the examples we’ve looked at involve styling the parent based on one of its descendants. This is very cool, but it’s only the tip of the iceberg.

Check this out:

```html
<style>
  p:has(+ figure) {
    font-weight: bold;
  }
</style>

<p>
  This is a regular paragraph, with no
  custom styles applied.
</p>

<p>
  This paragraph introduces this figure:
</p>

<figure>
  <img
    src="https://www.joshwcomeau.com/images/css-has/punk-cat.png"
    alt="Photo of a hairless cat with a doodled mohawk"
  >
</figure>

<p>
  See how the paragraph right before the
  <em>figure</em> was given bold text, while
  the other paragraphs like this one are
  untouched?
</p>
```

In this scenario, I'm selecting all paragraphs that come *right before* a `<figure>` tag. The big difference here is that there’s no parent/child relationship; the paragraphs and figures are siblings!

Now, to be clear, we’ve been able to do *similar* things in CSS for quite a while, using the “next-sibling combinator”, `+`. This little fella allows us to select an element that comes *after* a given selector:

```html
<style>
  figure + p {
    font-weight: bold;
  }
</style>

<p>
  This paragraph comes <i>before</i> the figure.
</p>

<figure>
  <img
    src="https://www.joshwcomeau.com/images/css-has/fancy-cat.png"
    alt="Photo of a gray cat with a doodled top hat and monocle"
  >
</figure>

<p>
  This paragraph comes <i>after</i> the figure.
</p>
```

On its own, the `+` combinator can only be used to select elements that come *after* a given selector in the DOM. It only works in one direction. With `:has`, we can flip the order, which means that together, we can select elements in either direction!

```html
<style>
  p:has(+ figure),
  figure + p {
    font-weight: bold;
  }
</style>

<p>
  By combining the previous two selectors, we can
  select paragraphs on either side of the figure!
</p>

<figure>
  <img
    src="https://www.joshwcomeau.com/images/css-has/sparkly-cat.png"
    alt="Photo of an orange cat with doodled glasses and sparkles"
  >
</figure>

<p>
  See? This paragraph is bold too! ✨
</p>
<p>
  This paragraph is unselected, since it isn’t
  adjacent to a &lt;figure&gt;.
</p>
```

**We’re not limited to direct siblings, either.** With `:has`, we can style one element based on another element in a totally different container!

Here’s a wild example, adapted from [Ahmad’s comprehensive blog post on :has](https://ishadeed.com/article/css-has-guide/). Try hovering over the category buttons and/or the books:

```html
<style>
  html:has(
    [data-category="sci-fi"]:hover
  ) [data-category="sci-fi"],
  html:has(
    [data-category="fantasy"]:hover
  ) [data-category="fantasy"],
  html:has(
    [data-category="romance"]:hover
  ) [data-category="romance"] {
    background: var(--highlight-color);
  }
</style>

<header>
  Categories:
  <ul>
    <li>
      <button data-category="sci-fi">
        Sci-Fi
      </button>
    </li>
    <li>
      <button data-category="fantasy">
        Fantasy
      </button>
    </li>
    <li>
      <button data-category="romance">
        Romance
      </button>
    </li>
  </ul>
</header>

<!--
  These are 4 of my favourite books!
  If you like sci-fi/fantasy, check
  them out. 😄
-->
<div class="book-grid">
  <a data-category="sci-fi">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/psalm.jpg"
    />
    A Psalm For The Wild-Built
  </a>
  <a data-category="fantasy">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/season.jpg"
    />
    The Fifth Season
  </a>
  <a data-category="sci-fi">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/glory.jpg"
    />
    Some Desperate Glory
  </a>
  <a data-category="romance">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/winter.jpg"
    />
    Winter’s Orbit
  </a>
</div>
```

> Alternative control schemes
>
> If you’re reading this on a mobile/tablet device and don't have a mouse to hover with, you can alternatively tap the category buttons to trigger the same effect. And if you’re a keyboard user, you can focus the category buttons.
>
> The CSS for these alternative control schemes can be found in the `styles.css` tab.

Hovering over one of the category buttons will add a hover state to the buttons themselves, *as well as any books that match the selected category!* Likewise, hovering over one of the books highlights the matching category.

It’s hard to parse the CSS in the constrained space within the playground, so here’s the core CSS logic in a more spacious box:

```css
html:has([data-category="sci-fi"]:hover) [data-category="sci-fi"] {
  background: var(--highlight-color);
}
```

```css
html:has(
  [data-category="sci-fi"]:hover
) [data-category="sci-fi"] {
  background: var(--highlight-color);
}
```

The first part of this selector uses the same “global detection” logic we saw earlier. We’re checking to see if the DOM contains a node that:

- Sets the
  
  category
  
  data attribute to
  
  "sci-fi"
  
  , and
- Is currently being hovered.

Instead of applying styles directly to the `<html>` tag, though, we’re instead looking for any *descendants* that have the `category` data attribute set to `"sci-fi"`.

To paraphrase the logic here, I'm essentially saying: *“If the HTML document contains at least 1 hovered element with `category` set to `"sci-fi"`, apply the following CSS to all elements with that category”*. In this particular case, the CSS I'm applying is a lilac background color, but it could be anything!

The wild thing about this example is that the actual DOM structure doesn’t matter. The category buttons are in a totally different part of the DOM from the book elements. There’s no parent/child relationship, or even a sibling relationship! The only thing they have in common is that they’re both descendants of the root `<html>` tag, same as any other node in the document.

**It kinda feels like `:has` is the “missing selector” in CSS.** Historically, there have been a bunch of relationships we just couldn’t express in CSS. With `:has`, we can select any element based on the properties/status of any *other* element. No limits!

## The best tool for the job

As we’ve seen, the `:has` selector is *incredibly* powerful. Things that used to require JavaScript can now be accomplished exclusively using CSS!

But just because we *can* solve problems like this, does that mean we *should?*

I'm a big fan of using whichever tool can solve the problem with the least amount of complexity. And when a problem can be solved either with CSS or JavaScript, the CSS solution tends to be much simpler.

With `:has`, however, things can get pretty complicated. Here’s a “final” version of the snippet we just saw, including alternative controls for mobile/keyboard:

```css
html:where(
  :has([data-category="sci-fi"]:hover),
  :has([data-category="sci-fi"]:focus-visible),
  :has([data-category="sci-fi"]:active),
) [data-category="sci-fi"],
html:where(
  :has([data-category="fantasy"]:hover),
  :has([data-category="fantasy"]:focus-visible),
  :has([data-category="fantasy"]:active),
) [data-category="fantasy"],
html:where(
  :has([data-category="romance"]:hover),
  :has([data-category="romance"]:focus-visible),
  :has([data-category="romance"]:active),
```
