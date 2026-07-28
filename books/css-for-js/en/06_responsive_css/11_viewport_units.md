# Viewport Units

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/11-viewport-units

Did you know that CSS has types?

Every value that you might think to use, like *24px* or *10%* or *#FF0000*, has a type. It might be a `<length>` or a `<color>` or an `<angle>`, or one of [many other possible types](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Types).

Our CSS properties, meanwhile, accept values of specific types. `background-color` accepts a `<color>`, so `hsl(0deg 100% 50%)` is a valid value, but `100%` isn't.

The `<length>` type is one of the most common. Properties like `width` or `padding` accept `<length>` values, and it contains units like *px* and *em* and *rem*, and more obscure ones we'll cover later, like *ch*.

It also includes *viewport units*, the subject of this lesson.

There are two main viewport units: `vw` (Viewport Width) and `vh` (Viewport Height).

`1vw` is equivalent to 1% of the viewport width. For example:

```css
.box {
  width: 10vw; /* 10% of the viewport width */
  height: 25vh; /* 25% of the viewport height */
}
```

We can use these units with `width` and `height`, but the *really* cool thing is that we can use them with *any property that accepts `<length>` units*.

In this playground, we use it to increase the distance between letters:

Viewport units have [excellent browser support](https://caniuse.com/viewport-units): all major browsers, and even Internet Explorer, all the way back to IE 9!

> Digging deeper
>
> You can learn much more about CSS' type system, and how it helps keep us in check, in Eric Bailey's awesome article, [“CSS is a Strongly Typed Language”](https://css-tricks.com/css-is-a-strongly-typed-language/).

## The mobile height issue

The `vh` unit in particular is often used to solve one annoying problem: making sure that an element is exactly as tall as the viewport. No taller, no shorter.

Unfortunately, it doesn't quite work as you'd expect on mobile. To understand why, we need to look at how modern mobile browsers work.

When a page is loaded on a mobile browser, it includes an "expanded" browser UI: the address bar is tall and tappable, and an array of buttons line up along the bottom. Once you start scrolling, though, the browser UI slips away, making more space for the content:

![A screenshot of an iPhone browser, with the full browser UI. An annotation labels the height of the viewport as 635px](../../images/06_responsive_css_11_01_a_screenshot_of_an_iphone_browser_with_the_full_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_635px.png)

![A screenshot of an iPhone browser, with minimal browser UI. An annotation labels the height of the viewport as 750px](../../images/06_responsive_css_11_02_a_screenshot_of_an_iphone_browser_with_minimal_browser_ui_an_annotation_labels_the_height_of_the_viewport_as_750px.png)

The screenshots are from Safari on my iPhone X, but Chrome on Android has a similar effect.

When Apple first introduced this "slide-away" UI feature, the `vh` unit was dynamic: it would grow to match the viewport height when the UI slid away. This led to some really bad experiences, though: having elements shift and resize when you start scrolling is unexpected, and led to some very janky experiences.

So nowadays, the `vh` unit **always refers to the largest possible height**. In our example above, `100vh` will always equal 750px, even when the page first loads, and the viewport is actually only 635px tall.

If you set an element to have `100vh`, therefore, it won't fit on the screen:

You can try this demo yourself, on your mobile device, at this URL:

- courses.joshwcomeau.com/demos/full-height-vh

How do we work around this? We have a few options:

1. We can use a JS-based solution to change how the
  
  vh
  
  unit works. The most popular solution is
  
  viewport-units-buggyfill
  
  . Personally, I wouldn't recommend this unless you
  
  really
  
  need the
  
  vh
  
  unit to work. Even if it works perfectly today, it could break when browsers update (and imagine how hard it would be to trace that bug!)
2. We can use the
  
  percent-based trick we learned in Module 1
  
  , passing percentages down so that they can be used where you need them.
3. We can tweak our designs so that they don't need to fill the viewport exactly. Fixed-height designs tend to be rigid and flaky; better to have a fluid design that doesn't have such a strict height requirement.

The `vh` unit can still come in handy, but it probably shouldn't be used in this exact situation.

> Dynamic viewport units
>
> So, browser vendors are aware of this issue, and they've been working on fixing it!
>
> There are several new units we can use:
>
> - svh
>
>   — Small Viewport Height
> - lvh
>
>   — Large Viewport Height
> - dvh
>
>   — Dynamic Viewport Height
>
> The `lvh` unit works like the `vh` unit does; it always refers to the *full* viewport height, once the browser UI has shrunk down.
>
> `svh` always refers to the *smaller* height, the height that first shows when the page loads.
>
> Finally, `dvh` will dynamically adjust as the viewport height changes. This is the way our `height: 100%` alternative works.
>
> When I originally created this course, these units were only in a very small % of browsers. As I write this update in March 2025, these units have [shipped in all major browsers](https://caniuse.com/viewport-unit-variants), and are available for 94% of users!
>
> It's still worth adding a `vh` fallback for the other 6% of people. Here's how I recommend using viewport units today:
>
> ```css
> .some-element {
>   height: 100vh; /* Fallback for legacy users */
>   height: 100dvh;
> }
> ```
>
> Unfortunately, I haven't had the chance to update the rest of this course. So, anywhere you see me use `vh`, pretend I'm also adding a `dvh` declaration!

## The desktop scrollbar issue

Unfortunately, `vh` isn't alone in having some problems: the `vw` unit isn't perfect either!

Here's the problem: `vw` refers to the viewport width *not counting the scrollbar*.

On mobile, this is fine, because the scrollbar floats transparently above the content. On desktop, though, the scrollbar usually takes up its own space, within the viewport. The exact width depends on the platform and on the styling.

This means that if we set an element to stretch to `100vw`, and our scrollbar is 15px wide, we'll wind up with 15px of horizontal overflow:

You can also [view a live example](https://courses.joshwcomeau.com/demos/100vw) of this issue, though the issue will only be present on desktop (on mobile, scrollbars don't take up any width).

> Enabling scrollbars on macOS
>
> As we saw in the [“Overflow” lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow#scroll), macOS treats scrollbars a little bit differently from other operating systems.
>
> If you're using a device with horizontal scroll, like a trackpad or a magic mouse, macOS will *hide scrollbars by default*, and show them as a semi-transparent overlay when needed.
>
> We should update this setting so that our experience matches that of our users. It can be done in the system preferences. Set “Show scroll bars” to “Always”:
>
> ![A screenshot of the macOS settings, showing a “Show scroll bars” setting](../../images/06_responsive_css_11_03_a_screenshot_of_the_macos_settings_showing_a_show_scroll_bars_setting.png)

**Can we fix this?** Sorta, but not really. 😬

In an earlier version of this lesson, I included a JS snippet that would dynamically measure the width of the scrollbar, and make it available to us through a CSS variable. Since publishing this lesson, though, I've come to realize that it's not the best idea. This is for several reasons:

1. If you're using "server-side rendering" in a JS framework like React, there will be a delay before the JS runs, meaning that the value won't be defined at first, potentially breaking the layout.
2. If the page loads without a scrollbar, but later introduces one (eg. after fetching data from the network), the scrollbar width won't be defined.
3. While it
  
  seems
  
  to work pretty well in most situations I've tried, there are probably more edge-cases I haven't run into.

This is a bummer, but honestly, **I don't really find the `vw` unit super useful.** As we learned about in [Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height), block-level elements will expand horizontally, making it much easier to use percentage-based widths compared to percentage-based heights.

The one common use case I've seen for `vw` is to "break out" of parent containers, but I have a [grid-based approach](https://courses.joshwcomeau.com/css-for-js/07-css-grid/15-full-bleed) that feels much less hacky to me.

I'll include my JS snippet below, but please use it with caution:

> Legacy JS snippet
>
> Here's the content this lesson used to contain, showing how to dynamically compute the scrollbar width and store it in a CSS variable:
>

>
> First, we need to calculate the width of the scrollbar. We can do so with this expression:
>
> ```js
> const scrollbarWidth =
>   window.innerWidth - document.documentElement.clientWidth;
> ```
>
> `window.innerWidth` refers to the viewport width; it doesn't care about scrollbars. `documentElement.clientWidth`, however, refers to the usable space within the document.
>
> Here's an example: Let's say our window is 500px wide, and our scrollbar is taking up 20px. `window.innerWidth` will be `500`, and `clientWidth` will be 480. By subtracting, we get the difference of `20`.
>
> If there is no scrollbar, or the scrollbar is a non-blocking overlay, `scrollbarWidth` will be `0`, since our two width values will be identical.
>
> Now that we know how wide the scrollbar is, we can assign it to a CSS variable:
>
> ```js
> document.documentElement.style.setProperty(
>   '--scrollbar-width',
>   scrollbarWidth + 'px'
> );
> ```
>
> By attaching this CSS variable to the `documentElement`, we make it globally available (it's the same thing as targeting `html` in CSS).
>
> With the help of magical `calc`, we can work with `vw` units without worrying about scrollbars:
>
> ```css
> .wrapper {
>   width: calc(100vw - var(--scrollbar-width));
> }
> ```
>
> We can even take this a step further, by assigning that `calc` expression to a variable:
>
> ```css
> html {
>   --full-width: calc(100vw - var(--scrollbar-width));
> }
>
> .wrapper {
>   width: var(--full-width);
> }
> ```
>
> We want to make sure to set the `--scrollbar-width` as early as possible.

## vmin and vmax

There are two more nifty viewport units: `vmin` and `vmax`.

`vmin` will refer to the *shorter dimension*, while `vmax` refers to the longer one. On a portrait phone, `50vmin` is equivalent to `50vw`, but on a landscape monitor, `50vmin` would be equal to `50vh`.

These units are nifty, but honestly, I don't find myself reaching for them that often. If they have practical everyday use cases, I haven't discovered them yet.

**Update, January 2024:** I’ve discovered a practical everyday use case! We can use `border-radius: 100vmax;` to create perfectly-circular corners, no matter how big or small an element is. We'll cover it [later in the course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.02-circular-radius).
