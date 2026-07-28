# Focus Visible

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.01-focus-visible

At any given moment, exactly one element on the page will be considered “active”. We refer to this as the element being focused.

There are many ways that focus can move between elements, including:

1. Hitting the “Tab” key will cycle to the next interactive element
2. Clicking an interactive element will focus it

Browsers have a built-in way of letting users know which element is focused. As I write this in January 2023, on macOS Chrome, it looks like this:

Focus indicators vary between browsers and operating systems, and they've changed a lot over the years. Often, it's represented as a blue glow, or a black outline.

**These indicators are important**—without them, someone navigating without a pointer device would have no way of knowing which element is selected, or where they are on the page!

But these visual outlines were also a bit of a pet peeve for designers. “Those blue rings clash with our sophisticated aesthetic!”, they'd proclaim. “Get rid of them!”

To help with this problem, a new pseudo-class was added: `:focus-visible`. This pseudo-class is very similar to `:focus`, but it only matches when the element is focused *and* the user is using a non-pointer input device (eg. keyboard, paddles, sip-and-puff switch, …).

The idea was that developers could wipe out the default focus styles, and re-add them to `:focus-visible`, so that they wouldn't be shown to folks using a mouse, trackpad, or touchscreen.

A year or two ago, though, browsers started updating their User-Agent stylesheets. These days, **focus indicators are applied to `:focus-visible` instead of `:focus`:**

```css
/* This is what browsers do nowadays: */
button:focus-visible {
  outline: 5px auto -webkit-focus-ring-color;
}
```

In other words, those annoying blue rings are *already removed* for people using a pointer device! We don't need to do anything as developers anymore.

Experiment with these interactive elements to see for yourself:

```html
<section>
  <a href="">Link One</a>
  <a href="">Link Two</a>
  <a href="">Link Three</a>
  <br />
  <button>Button One</button>
  <button>Button Two</button>
  <br />
  <input /> <input />
</section>
```

(If you're using Safari, you'll need to hold `Option` while tabbing to select links and buttons.)

In my tests across all major browsers on Windows and macOS, focus rings no longer show up when clicking links and buttons. They *do* still show up on text inputs, but that seems like a good thing; you need to know which element is focused when typing!*

Thanks to the modern web, **there is no longer any reason to remove focus outlines!**. The following code should *not exist* in your codebase, unless you're replacing the default focus indicator with an even higher-contrast one.

```css
button {
  outline: none;
}
```

> Keeping track of focus
>
> You can track which element is focused in JavaScript with `document.activeElement`.
>
> The Chrome devtools allow you to set up "live expressions". This expression will be polled several times a second, and the result is shown in the console:
>
> This can be useful for testing focus during interactions (eg. opening/closing modals).
>
> [Learn more about live expressions](https://developer.chrome.com/docs/devtools/console/live-expressions/) in the Chrome docs.
