# Smooth Behavior

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.01-smooth-scrolling

There are a few problems that used to be Hard JavaScript Problems, but are now Easy CSS Problems. Smooth scrolling is one of them.

For context, let's imagine that our HTML looks like this:

```html
<h2 id="chapter-2">Chapter Two</h2>

<a href="#chapter-3">Skip to Next Chapter</a>

<p><!-- Content excluded --></p>
<p><!-- Content excluded --></p>
<p><!-- Content excluded --></p>
<p><!-- Content excluded --></p>

<h2 id="chapter-3">Chapter III</h2>
```

When the user clicks on the "Skip to Next Chapter" link, they'll be scrolled down the page, so that the "Chapter III" heading is at the top of the viewport.

By default, this process is instantaneous. The user is teleported to the new location. But what if we could smooth out the process?

Here's an example, taken from this very course platform!

We can enable it site-wide with 1 CSS declaration:

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

It's important to gate this property behind a `prefers-reduced-motion` media query; the fast-scrolling animation is exactly the sort of motion that can be problematic for some people.

Smooth scrolling is disabled by default. The default value for the `scroll-behavior` property is `auto`, which jump-cuts the user to the new location.

> Scroll-jacking
>
> In this lesson, we're focused exclusively on *action-driven scrolling* — the user clicks a link or a button, and the browser takes them to the appropriate place.
>
> You might be wondering how to implement broader smooth scrolling, so that when the user scrolls through the page, a smooth effect is used.
>
> **This is known as “scroll-jacking”, and it's never a good idea.** Most people *hate* when a website changes how it feels to scroll up/down the page. It feels like a loss of control.
>
> It's also *impossible* to do well. You might create the most natural-feeling scroll effect for folks using finger scrolling, but that same effect will feel terrible for someone using a mouse wheel. There is a surprisingly wide array of scroll inputs used, and they all have different characteristics. There is no smooth scrolling that works well for all of them.

> Browser support
>
> As of September 2024, this property is available in all major browsers, and is sitting at ~95% support. 🎉
>
> I also don’t think we really need to worry about browser support for features like this. Smooth scrolling is a perfect use case for progressive enhancement — folks on supported browsers will have a slightly improved experience, but the product will still be perfectly usable for folks using Internet Explorer.
>
> If you *really* need to support this feature universally, a [battle-tested polyfill](https://github.com/iamdustan/smoothscroll) does exist. And you can see up-to-date support [on caniuse](https://caniuse.com/?search=scroll-behavior).

## Customizing the scroll behavior

`scroll-behavior` doesn't let us tweak the duration or easing of the scroll animation. It's up to the browser and the operating system.

Believe it or not, though, *I think this is a good thing.*

To understand why, we need to understand what the point of smooth scrolling is.

In my opinion, it's not really about polish or branding. It's a usability feature; Smooth scrolling provides continuity, a sense of cohesion between where you started and where you landed. It prevents the disorientation that comes from clicking a link and suddenly being teleported to a different part of the page.

We don't actually want the user to consciously notice the scroll animation, though. It should serve as a subconscious cue, something that happens in the background. By not letting developers customize smooth scrolling on a site-by-site basis, the experience is consistent and familiar. Which is exactly what we want.

## Accessing in JavaScript

Sometimes, we want to control scroll position from within JavaScript. For example, maybe we want to scroll the user to the top of the page when they submit a form:

```js
function handleSubmit(ev) {
  window.scrollTo(0, 0);
}
```

By default, the `scrollTo` method will inherit the behavior specified in CSS. If you've added `scroll-behavior: smooth` to the `html` tag, `window.scrollTo` will automatically be smooth!

We can also manually specify scroll behaviour, using the long-form version of this method:

```js
const prefersReducedMotion = getPrefersReducedMotion();

window.scrollTo({
  top: 0,
  left: 0,
  behavior: prefersReducedMotion ? 'auto' : 'smooth',
});
```

Note that we want to first check if the user has expressed a preference for motion; the `getPrefersReducedMotion` function is defined in the [“Animation Accessibility” lesson](https://courses.joshwcomeau.com/css-for-js/08-animations/12-accessibility#accessing-in-javascript)

## Scrolling into view

The `scrollTo` method takes a pixel value. This is good for scrolling users to the very top of the page, but what if you want to scroll them to a particular element? Like, say, the main heading of the page?

The `scrollIntoView` method is perfect for this:

```js
const prefersReducedMotion = getPrefersReducedMotion();

const target = document.querySelector('.title');

target?.scrollIntoView({
  behavior: prefersReducedMotion ? 'auto' : 'smooth',
});
```

Like `scrollTo`, `scrollIntoView` can opt into smooth scrolling. [Learn more about it on MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView).

(If you haven't seen the `?.` operator before, it's called the [Optional Chaining operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining), and it's a wonderful addition to JS!)

## SPA trouble

If you're working in a single-page application (eg. a React app), you may notice some curious behaviour with smooth scrolling.

For example, if I was to enable smooth scrolling app-wide on this course platform, this would be the experience when changing lessons:

In a traditional server-rendered application, clicking a link would load an entirely new HTML file, with the scroll position being instantly reset to the top. In a SPA, though, the navigation happens client-side.

On this course platform, the user is scrolled to the top of the page when a new lesson is loaded, but this happens from within JS! So when the JS framework tries to restore the scroll position, simulating a traditional server-rendered application, smooth scrolling gets in the way.*

There are other little issues too. For example, closing a full-screen playground triggers a weird animated scroll.

To solve these problems, I've disabled page-wide smooth scrolling, and opted in on a case-by-case basis.

We can create a `SmoothScrollTo` component that uses smooth scrolling for specific links:

```js
function SmoothScrollTo({ id, children }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  function handleClick(ev) {
    // Disable the default anchor-clicking behavior
    // of scrolling to the element
    ev.preventDefault();

    const target = document.querySelector(`#${id}`);
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <a
      href={`#${id}`}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}
```

`usePrefersReducedMotion` is a React hook I've created that performs the prefers-reduced-motion check. You can learn more about it in my blog post, [Accessible Animations in React](https://www.joshwcomeau.com/react/prefers-reduced-motion/).

Using this method, we can be very precise with our smooth-scrolling, while still leveraging the native behavior built into the browser.

Because we're still rendering an `<a>` tag, everything else still works as you'd expect; links can be opened in new tabs, and the page will still work even with JS disabled (assuming the React application is server-side rendered).
