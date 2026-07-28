# Managing z-index

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/08-reducing-z-index

One of the most common frustrations when it comes to CSS is getting stuck fighting the "z-index wars".

Here's how this happens: you have an element which is rendering behind another element, but you want it to be in front. So you pick a bigger value for its z-index, maybe 100, and it solves your problem. Later, you have another element that needs to be even higher, so you pick an even higher arbitrary value. This process repeats over and over. As the application matures, the numbers get bigger and bigger. It's like z-index inflation.

Here's the good news: we don't have to play these reindeer games!

In some cases, we can avoid setting z-index, relying on DOM order instead. And in other cases, we can bundle up our layers into an isolated stacking context.

Let's look at some strategies for reducing z-index pain.

## Swapping DOM order

Let's suppose we have a card, and we want to sprinkle some decorative blobs behind the card:

![A card sitting in front of 4 decorative blobs](../../images/03_rendering_logic_ii_08_01_a_card_sitting_in_front_of_4_decorative_blobs.png)

We'll use absolute positioning to place those shapes around the card. The code might look something like this:

```html
<style>
  .wrapper {
    /* Create a containing block */
    position: relative;
  }
  .card {
    position: relative;
    z-index: 2;
  }
  .decoration {
    position: absolute;
    z-index: 1;
  }
</style>

<div class="wrapper">
  <div class="card">
    Hello World
  </div>
  <img
    alt=""
    src="/decorative-blob-1.svg"
    class="decoration"
    style="top: -20px; left: -70px;"
  />
  <img
    alt=""
    src="/decorative-blob-2.svg"
    class="decoration"
    style="top: -50px; left: -10px;"
  />
  <!-- Other blobs omitted for brevity -->
</div>
```

We want the card to sit in front of the blobs, so we give it a higher z-index.

But! If we were to switch the order of these DOM nodes, we wouldn't need to use z-index at all:

```html
<style>
  .wrapper {
    position: relative;
  }
  .card {
    position: relative;
  }
  .decoration {
    position: absolute;
  }
</style>

<div class="wrapper">
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-1.svg"
    class="decoration"
    style="top: -20px; left: -70px;"
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-2.svg"
    class="decoration"
    style="top: -50px; left: -10px;"
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-3.svg"
    class="decoration"
    style="bottom: -80px; right: -50px;"
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/decorative-blob-4.svg"
    class="decoration"
    style="bottom: 50px; right: -120px;"
  />
  <div class="card">
    Hello World
  </div>
</div>
```

If we don't specify a z-index, the browser will paint positioned elements based on their DOM order. So as long as our card uses positioned layout (with `position: relative`) and comes *after* the blobs, it'll be painted on top. This is true across browsers and devices.

(We can put the CSS rules in whichever order we'd like; the only thing that matters is the order of the HTML elements.)

> Be careful with this strategy!
>
> Swapping the DOM order to control rendering can be a very useful trick, but it isn't always appropriate.
>
> When we swap the order of two DOM nodes, we also swap their order in the tab index. For folks who navigate with a keyboard, they encounter elements *based on the DOM order*.
>
> In the example above, this isn't a problem, since the decorative images aren't interactive. Keyboard users will skip right past them no matter where in the DOM they are.
>
> But if we were to swap the order of an element containing *interactive* elements — links, buttons, form inputs — it can have a jarring effect on the user experience for keyboard navigators.

## Isolated stacking contexts

Let's suppose we're building a "pricing" page.

We implement the design we receive, and wind up with the following UI:

![3 pricing cards side-by-side](../../images/03_rendering_logic_ii_08_02_3_pricing_cards_side_by_side.png)

We're all set to ship it, when our PM swings by our desk and says “Hi there — the marketing team wants us to make a change…”

The new design emphasizes the "pro" plan by floating it so that it sits above the other two cards:

![3 pricing cards side-by-side, with the center card elevated above](../../images/03_rendering_logic_ii_08_03_3_pricing_cards_side_by_side_with_the_center_card_elevated_above.png)

We can render this sort of UI using something like Flexbox, but we'll hit a problem: by default, elements stack according to their DOM order. We'll wind up emphasizing the wrong card:

![3 pricing cards side-by-side, but with a shadow bug, highlighted with an annotation](../../images/03_rendering_logic_ii_08_04_3_pricing_cards_side_by_side_but_with_a_shadow_bug_highlighted_with_an_annotation.png)

Unfortunately, we can't use the DOM-order-swap trick we learned earlier—it would mess up the keyboard tab order. So instead, we'll use `z-index`, giving the middle card a higher z-index value so that it shows up on top:

```html
<style>
  .card {
    position: relative;
    z-index: 1;
  }
  .primary.card {
    z-index: 2;
  }
</style>

<section class="pricing">
  <article class="card">
    <!-- Stuff omitted -->
  </article>
  <article class="primary card">
    <!-- Stuff omitted -->
  </article>
  <article class="card">
    <!-- Stuff omitted -->
  </article>
</section>
```

We test this code, and it works great! The middle card sits on top. So we ship it to production, feeling satisfied with ourselves. But then, an hour later, we receive a Slack message from the customer success team:

“Hey, I think your recent deploy broke something…”

We check it out, and sure enough, something very funky is going on:

We forgot about the site's sticky header! And, weirdly, it's slipping *between* the cards.

Here's why this is happening: the cards and that header are **all in the same stacking context**. Their z-index values are being compared and applied. And it just so happens that the header shares the same z-index value as our primary card.

Here's a wider view of the HTML/CSS responsible for this bug:

```html
<style>
  header {
    position: fixed;
    z-index: 2;
  }

  .card {
    position: relative;
    z-index: 1;
  }
  .primary.card {
    z-index: 2;
  }
</style>

<header>Synergistic Inc.</header>
<main>
  <section class="pricing">
    <article class="card">
      <!-- Stuff omitted -->
    </article>
    <article class="primary card">
      <!-- Stuff omitted -->
    </article>
    <article class="card">
      <!-- Stuff omitted -->
    </article>
  </section>
</main>
```

The two side cards have a `z-index` of 1, so they slip behind the header. But the primary card matches the header's `z-index` of 2. And since the primary card comes later in the DOM order, it shows up on top.

In order to fix this, we need to **create an isolated stacking context**. If we can bundle those 3 cards into their own context, we can guarantee that they all slip behind the header.

One way to do this is to give the `.pricing` wrapper a `position` and `z-index`:

```css
.pricing {
  position: relative;
  z-index: 1;
}
```

These two properties create a stacking context, *flattening* all of the elements inside. This means that the elements *as a group* will either sit above or below our header, but there's no way for them to become interlaced with other elements.

It doesn't matter how high the z-index inflation gets *within* that group, either: even if we had 10 cards with 10 different z-index values, none of those values will matter outside of that context.

This is a key strategy when it comes to fighting the z-index wars. By intentionally bundling layered elements into stacking contexts, we reduce the number of "top-level" elements with z-index values.

But there's one more thing that makes this strategy even better.

### The isolation property

Instead of adding `position: relative; z-index: 1;` to our `.pricing` selector, we can do this:

```css
.pricing {
  isolation: isolate;
}
```

The `isolation` property does precisely 1 thing: creates a stacking context.

It has the same effect of flattening all of the child elements, but it does so without requiring that we also set a `z-index` on the parent. It's the lightest-touch way to create a stacking context.

This is especially valuable in the era of component-driven frameworks. Our application might have a `Pricing` component that renders our group of cards, and we might use that component in multiple places. This way, we aren't prescribing a z-index value to be used *everywhere*.

Ever since discovering the `isolation` property, I've been using it a ton. Whenever a child within a component applies a `z-index` value, I add `isolation: isolate` to the component's parent element. This guarantees that we won't see weird "slip-in-between" bugs, like the one we saw with the sticky header. But it doesn't contribute at all to z-index inflation, or force me to pick a value.

Adam Wathan, creator of Tailwind, has similarly [discovered its value](https://twitter.com/adamwathan/status/1413172824487907333), and has added an `isolate` utility to the library.

Here's a live-editable version of the code we've been talking about. Play with it yourself to see how it works!

```html
<style>
  header {
    position: fixed;
    z-index: 2;
  }
  .pricing {
    /*
      Try removing me, and then
      scroll the page.
    */
    isolation: isolate;
  }
  .card {
    position: relative;
    z-index: 1;
  }
  .primary.card {
    z-index: 2;
    margin: -32px -16px;
  }
</style>

<header>
  Synergistic Inc.
</header>
<section class="pricing">
  <article class="card">
    <h2>Starter</h2>
    <div class="price">$29</div>
    <p>For personal projects.</p>
    <ul>
      <li>3 projects</li>
      <li>100gb monthly transfer</li>
      <li>20gb storage</li>
      <li>No support</li>
    </ul>
    <button>Buy Now</button>
  </article>
  
  <article class="primary card">
    <h2>Pro</h2>
    <div class="price">$99</div>
    <p>For small businesses looking to grow. Our most popular plan for ambitious organizations.</p>
    <ul>
      <li>10 projects</li>
      <li>500gb monthly transfer</li>
      <li>1tb storage</li>
      <li>Email customer support</li>
    </ul>
    <button>Buy Now</button>
  </article>
  
  <article class="card">
    <h2>Enterprise</h2>
    <div class="price">Contact Us</div>
    <p>For large orgs.</p>
    <ul>
      <li>Unlimited projects, transers, storage.</li>
      <li>Dedicated phone & email support</li>
    </ul>
    <button>Buy Now</button>
  </article>
</section>
```

> Flexbox?
>
> This snippet uses some CSS we haven't seen yet, like Flexbox and fixed positioning. We'll learn much more about this stuff soon enough.
>
> There's one interesting interaction here, though: The `.card` elements can use `z-index` even if they don't set `position: relative`!
>
> This happens because the Flexbox algorithm uses the `z-index` property in the same way that the Positioned layout algorithm does. `z-index` doesn't work in Flow layout, but it does in Flexbox (as well as Grid).
>
> We'll learn more about how [Flexbox interacts with other layout modes](https://courses.joshwcomeau.com/css-for-js/04-flexbox/11-flex-interactions#flexbox-and-z-index) in Module 4.

> Browser support
>
> `isolation` is supported by all modern browsers, but not by Internet Explorer. If you need to support IE, you'll need to find another way to create a stacking context. Check out the [full list on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Positioning/Understanding_z_index/The_stacking_context#The_stacking_context)*.
