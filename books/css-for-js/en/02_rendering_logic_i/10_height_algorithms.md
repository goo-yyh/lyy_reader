# Height Algorithms

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height

We've seen how widths are calculated in Flow layout, but how about height?

In some ways, it works the same way. Setting an element to have a `height` of `50%` will force that item to take up half of the parent element's content area: no more, no less.

In other ways, they're quite different. The default "width" behaviour of a block-level element is to fill all the available width, whereas the default "height" behaviour is to be as *small* as possible while fitting all of the element's content; it's closer to `width: min-content` than `width: auto`!

Also, we tend to treat height as "more dynamic" than width. We might feel comfortable setting our main content wrapper to have a max width of 750px, but we wouldn't usually do this with height; We want our design to work whether the content is 200 words, or 20,000 words. And even for pages with the exact same content, we expect that our containers will grow taller on phone screens, and shorter on desktop monitors.

We generally want to avoid setting fixed heights, otherwise we might wind up in a situation like this:

```html
<style>
  section {
    height: 100px;
    max-width: 300px;
    border: solid;
  }
</style>

<section>
  <p>
    Constraining height is generally a bad idea, because we usually don't know how much space the element's content will take up! This paragraph is breaking out of its box, because we've constrained its height to just 100 pixels.
  </p>
</section>
```

When it comes to layout wrappers like this, setting a fixed height is usually a bad idea. But what about when we want to set a *minimum* height?

For example, let's say that we have an element that wraps around our entire app. If a specific page doesn't have much content, the entire app might be less than 100% of our window height. What if we want it to take up *at least* 100% of the available space?

![Illustration of a website with a lot of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_01_illustration_of_a_website_with_a_lot_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

![Illustration of a website with a bit of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_02_illustration_of_a_website_with_a_bit_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

Our goal is to have a `.wrapper` element that will be no smaller than 100% of the available height. But `min-height: 100%` doesn't work:

```html
<style>
  .wrapper {
    min-height: 100%;
    border: solid;
  }
</style>

<section class="wrapper">
  <p>
    I'm not very tall!
  </p>
</section>
```

**Have you ever tried to use a percentage-based height, only to discover that it seems to have no effect?** In this lesson, we're going to look at why this happens.

As we saw earlier, the default behaviour of an element in terms of height is to be as *small* as possible, to contain its children.

Our `section` sits inside the `<body>` tag, and so when we set a percentage-based height or min-height, the percentage is based on that parent height. `<body>` doesn't *have* a specific height set, which means it uses the default behaviour: stay as short as possible, while still containing all the children.

In other words, we have an impossible condition: we're telling the `<section>` to be a percentage of the `<body>`, and the `<body>` wants to base its size off of the `<section>`. They're both looking to each other for guidance.

**This is a really common source of confusion.** It isn't fixed by Flexbox or Grid, either; those tools help us control the contents of a container, but that container still needs to get its height from somewhere!

Here's how to fix it:

- Put
  
  height: 100%
  
  on every element before your main one (including
  
  html
  
  and
  
  body
  
  )
- Put
  
  min-height: 100%
  
  on that wrapper
- Don't try and use percentage-based heights within that wrapper

When `html` is given `height: 100%`, it takes up the height of the viewport. That serves as our base. The `body` tag's 100% is based on that base size.

When we get to our wrapper, we want to use `min-height`. This way, the minimum size is equal to the viewport height, but it can overflow and take up more space if required by the content.

Here it is in code:

```html
<style>
  html, body {
    height: 100%;
  }
  .wrapper {
    min-height: 100%;
    border: solid;
  }
</style>

<div class="wrapper">
  <p>
    I fill the viewport now!
  </p>
</div>
```

> App wrapper gotcha
>
> JavaScript frameworks like React will render our applications into a container element. In order for percentage-based heights to work, we need to add `height: 100%` to this wrapper!
>
> If you use create-react-app, the wrapper has an ID of `root`. In Next.js, it's `__next`.
>
> Here's an example of how you can solve this problem for these two frameworks:
>
> ```css
> html,
> body,
> #root, /* for create-react-app */
> #__next /* for Next.js */ {
>   height: 100%;
> }
> ```
>
> Note that this isn't specific to React. We need to include selectors for *every* element that sits between the root `html` tag, and the element we want to stretch to 100% of the screen size.

But yeah, I don't want to distract from the fundamental takeaway here, because it's a really important one: **by default, width looks *up* the tree, while height looks *down* the tree.** An element's width is calculated based on its *parent's size*, but an element's *height* is calculated based on its *children*.

When it comes to height, a parent element will “shrinkwrap” itself around its children, like a pouch of vacuum-sealed food.

We can override this default behaviour by specifying an explicit value. For example, `width: 300px` and `height: 500px` don't look up *or* down the tree; they don't have to calculate anything, since we're giving it a specific value! So, I'm specifically talking about when we *don't* set `width`/`height`.

> What about the vh unit?
>
> You may be familiar with the `vh` unit, a unit designed exactly for this purpose. If you set `height: 100vh`, your element will inherit its height from the viewport size.
>
> Unfortunately, this unit doesn't *quite* work the way we'd often like, because of mobile devices.
>

>
> When you scroll on a mobile device, the address bar and footer controls slide away, yielding their space to the content. This means that scrolling on a mobile device changes the viewport height.
>
> To avoid flickering UI issues, browsers like iOS Safari and Chrome Android will set `vh` equal to the *maximum viewport height*, after scrolling. This means that when the page first loads, `100vh` will actually be quite a bit taller than the viewable area.
>
> If you want to see this for yourself, here are some demos. Give them a shot on your phone!
>
> - courses.joshwcomeau.com/demos/full-height-vh
> - courses.joshwcomeau.com/demos/full-height-percentage
>
> **These days, there are new units we can use that don't share this problem.** In particular, the `svh` unit (“Small Viewport Height”) will always correspond to the *shorter* viewport size, the initial condensed viewport.
>
> In cases where you want an element's height to be equal to the viewport, my recommendation is to do this:
>
> ```css
> .element {
>   height: 100vh; /* Fallback for older browsers */
>   height: 100svh;
> }
> ```
>
> This unit is available [across all modern browsers](https://caniuse.com/viewport-unit-variants), but it's still good to provide a fallback for older browsers.
>
> It's still worth knowing how percentage-based heights work, since there will be cases where you want to use a parent container's size rather than the viewport. But hopefully this new `svh` unit comes in handy!

## But what about that footer?

Earlier, we talked about the common UI challenge of having a footer that stays at the bottom:

![Illustration of a website with a lot of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_03_illustration_of_a_website_with_a_lot_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

![Illustration of a website with a bit of content and a footer stuck to the bottom of the screen](../../images/02_rendering_logic_i_10_04_illustration_of_a_website_with_a_bit_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

Having a full-height container is an important *pre-requisite*, but we haven't seen the tools needed to finish solving this problem. Ultimately, the goal with this module is to get comfortable with the height algorithm in Flow layout, to understand why `height` and `min-height` sometimes don't do what we expect.

Specifically, in order to solve this problem, we'd need to use Flexbox. Flexbox is the subject of an [upcoming module](https://courses.joshwcomeau.com/css-for-js/04-flexbox), and we'll see how to solve this and many other problems with it.

I know cliffhangers aren't any fun, though, so here's the solution. If it doesn't make sense to you yet, don't worry: before too long, you'll become a Flexbox champion 😄

```html
<style>
  html, body {
    height: 100%;
  }
  .wrapper {
    display: flex;
    flex-direction: column;
    min-height: 100%;
  }
  footer {
    border: solid hotpink;
    padding: 8px;
    margin-top: auto;
  }
</style>

<div class="wrapper">
  <p>
    I fill the viewport!
  </p>
  <footer>I'm at the bottom</footer>
</div>
```

It is also possible to solve this problem with *absolute positioning*, something we'll see in Module 2. I do not recommend this approach though: the footer can "overlap" other content, unless you're *very* careful and use a hacky workaround.
