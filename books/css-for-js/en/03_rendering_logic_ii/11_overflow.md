# Overflow

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow

When designers work on mockups, they tend to make assumptions about the kinds of data we'll be working with; they might, for example, assume that all names are fewer than 20 characters long.

As JS developers, we know that these assumptions never survive first contact with real data. 😅

As a fun example: you've probably heard of Pablo Picasso, the world-famous Spanish artist, with the weird geometrical faces. But do you know his full name? Here it is:

> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso

Good luck fitting *that* into a table cell!

This section deals with **overflow**, a condition that happens when content doesn't fit into its parent's content box.

Here's a quick example:

```html
<style>
  .info {
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
```

Typically, block elements have *variable height*, so they can grow as-needed to contain their children. But when we constrain the height by setting a specific value, we create an impossible condition.

The browser solves for this by letting the content spill outside the bounds, but without accounting for it in flow computations. If we add some additional content below that `name` box, you'll see that *the overflow has no effect on layout*, and we get a big mess of overlapping text:

```html
<style>
  .info {
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

To help us manage these kinds of situations, the browser makes a property available: `overflow`.

## Accepted values

`overflow` defaults to `visible`, which allows an element's content to extend beyond its bounds. Let's see what our other options are.

### Scroll

If we know that our content is going to overlap, we can slap an `overflow: scroll` declaration on it:

```html
<style>
  .info {
    overflow: scroll;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

> A warning for macOS developers!
>
> Beware: depending on your operating system and peripherals, `overflow: scroll` can look quite different!
>
> On my computer — an iMac with a trackpad — I only see scrollbars when I try and scroll within the target area:
>
> If I switch to a wired mouse, however, things look quite a bit different:
>
> ![Visible scrollbars in both directions](../../images/03_rendering_logic_ii_11_01_visible_scrollbars_in_both_directions.png)
>

>
> Historically, the default behaviour for `overflow: scroll` is to *always* show scrollbars, but some operating systems have begun taking liberties. macOS and certain distributions of Linux will do the “scrollbar hiding” thing.
>
> This may seem like a relatively harmless change, but it can have a pretty drastic effect in some cases. [Maxime Heckel](https://twitter.com/MaximeHeckel), a front-end developer and blogger, learned this the hard way, and accidentally added these huge blocky scrollbars:
>
> ![A code snippet with scrollbars below every line](../../images/03_rendering_logic_ii_11_02_a_code_snippet_with_scrollbars_below_every_line.jpg)
>
> Fortunately, macOS lets us disable scrollbar-hiding. It's important for us to see what our app will look like for the majority of our users!
>
> ![A screenshot of the macOS system preferences, showing a “Show scroll bars” setting](../../images/03_rendering_logic_ii_11_03_a_screenshot_of_the_macos_system_preferences_showing_a_show_scroll_bars_setting.png)
>
> It is a bit sad — as a user, I enjoy hidden scrollbars! But ultimately, this is a small sacrifice we can make to become better at our job.

Technically speaking, `overflow` is a shorthand for 2 distinct properties:

- overflow-x
- overflow-y

When we pass a single value, it uses that value for both horizontal and vertical axes. If we only want to allow scrolling in 1 direction, though, we can be a bit more precise:

```html
<style>
  .info {
    overflow-y: scroll;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

This works alright, but there's another option!

### Auto

`overflow: auto` will add scrollbars, like `overflow: scroll`, but *only when the content overflows.* It’s a "have your cake and eat it too" kind of situation.

When the content overflows, it looks just like `overflow-y: scroll`:

```html
<style>
  .info {
    overflow: auto;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

The content is overflowing because the `.info` wrapper has a constrained height. If we remove the `max-height` declaration, the container will grow, and the scrollbar will disappear:

```html
<style>
  .info {
    overflow: auto;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

In practice, we often don’t know whether an element should have a scrollbar or not: browser windows come in lots of shapes and sizes (not to mention, the content itself might be dynamic!). `overflow: auto` is the ideal behaviour when we know an element *might* overflow.

Now, we don't want to use this property *too* often. Sometimes, we want content to spill beyond the bounds of the container, like when using negative margins, or absolute positioning. We should use `overflow: auto` specifically when we want an element to have its own scrollbar if the content doesn't fit.

> Why use overflow: scroll?
>
> In most cases, `overflow: auto` is a better choice than `overflow: scroll`, but as with everything, there are tradeoffs involved.
>

>
> Inside an `auto` container, a layout shift will occur when the content grows to exceed the available space; the content box shrinks by ~15 pixels, the width of the scrollbar.
>
> This can be a bit jarring, so if you *know* that a container will need to scroll, using `overflow-y: scroll` can make for a smoother experience.
>
> An example might be any UI with a "Load more" button. If we know that the additional content will not fit in our container, I like to start with the scrollbar.
>
> We'll discuss this optimization strategy [much later in the course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.04-scroll-optimization).

### Hidden

`overflow: hidden` is an extreme option; any content that overflows the container is erased, totally hidden from the user:

```html
<style>
  .info {
    overflow: hidden;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

Why would you ever want to do this? I can think of two main reasons:

1. Hidden overflow is a necessary ingredient for truncating text with an ellipsis (…). We'll learn all about that in
  
  Module 6
  
  .
2. We can hide overflow for artistic purposes, on decorative elements:

```html
<style>
  .wrapper {
    position: relative;
    height: 150px;
    border: 3px solid;
    border-radius: 8px;
  }
</style>

<div class="wrapper">
  <div class="flourish one"></div>
  <div class="flourish two"></div>
</div>
```

Try removing `overflow: hidden`, and you'll notice two things:

1. The decorative blobs are no longer being constrained by the box.
2. We've introduced an undesirable horizontal scrollbar!

Accidental horizontal scrollbars are awful. We'll learn how to identify and prevent them in [Module 5](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/13-scrollburglars).

> Do future-you a favor
>
> So here's the thing about `overflow: hidden`. It's often deployed strategically, to solve specific problems.
>
> In this course platform, for example, I shift content over to show the menu on mobile:
>

>
> I use `overflow: hidden` to make sure that when the menu is open, the lesson content doesn't force the container to be wider than the screen.
>
> In my source code, I added a detailed comment explaining exactly why I'm using this property:
>
> ```css
> .wrapper {
>   /*
>     On mobile, we shift the lesson-content 300px to the right,
>     off-screen. I want it to be truncated, so that we only see
>     a sliver of the content when the menu is open.
>   */
>   overflow: hidden;
> }
> ```
>
> Adding detailed comments when using `overflow: hidden` is absolutely critical. Otherwise, you'll never remember why you set the property. If you refactor this property away, it won't be immediately obvious that you've broken something; it only causes problems on mobile, and this is primarily a desktop application.
>
> **My rule of thumb:** Always add a comment when employing this declaration. Future-you will thank you.

### Clip

There’s one more `overflow` value that was recently added to browsers: `overflow: clip`.

For the most part, `overflow: clip` works just like `overflow: hidden`:

```html
<style>
  .info {
    overflow: clip;
    max-height: 100px;
    border: 3px solid;
  }
</style>

<div class="info">
  <strong>Name:</strong> Pablo Diego José Francisco de Paula Juan Nepomuceno María de los Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
<div class="info">
  <strong>Born:</strong> 25 October 1881
</div>
```

In order to understand the difference between `clip` and `hidden`, we need to dig into one of the hidden mechanisms in CSS, *scroll containers*. We’ll learn about them in the next lesson.
