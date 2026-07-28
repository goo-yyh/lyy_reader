# Hidden Content

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/18-hidden-content

We have one last thing to get to before we wrap this module up: *invisible stuff*.

There's a surprising amount of subtlety when it comes to hidden content — there are a variety of ways to hide elements in CSS, and they all come with different tradeoffs. If you're not careful, you can introduce accessibility problems, or hurt your search engine rankings!

Let's look at some of the most common methods.

## display: none

This method is probably the most well-known way to hide content in CSS, and it’s very effective. Elements hidden with `display: none` won’t be painted, and they won’t participate in the layout at all, as though they don’t even exist.

It's unfortunate that this behaviour is triggered using the `display` property — it already has so many hats to wear! That same property is used to control whether an element is block or inline, as well as used to enable Flexbox and CSS Grid.

A button which is set to `display: none` cannot be clicked or focused. Notice that you can't select the "Two" button by tabbing through the existing buttons:

```html
<style>
  .hidden {
    display: none;
  }
</style>

<button>One</button>
<button class="hidden">Two</button>
<button>Three</button>
<button>Four</button>
```

This property can be very useful when combined with media queries to toggle between mobile and desktop variants of an element:

```css
.desktop-header {
  display: none;
}

@media (min-width: 1024px) {
  .desktop-header {
    display: block;
  }

  .mobile-header {
    display: none;
  }
}
```

In this snippet, we can see that by default, our `.desktop-header` is hidden. If the user's viewport is at least 1024px wide, however, we show the header by setting `display: block`, and hide the *mobile* header, flipping from one to the other. There will always be exactly 1 visible: never zero, and never both.

> Comparison with rendering
>
> If you use a framework like React, you may be wondering whether it makes sense to use `display: none` in CSS, or manage this entirely in React:
>
> ```jsx
> function Widget({ showButton }) {
>   return (
>     <div>
>       {showButton && <Button>Hello</Button>}
>     </div>
>   )
> }
> ```
>
> In many situations, either option is fine; the user experience won't be impacted by your choice. But there are some subtle things to be aware of.
>

>
> First, if the element's visibility is dependent on the viewport, like our `desktop-header` example above, you should absolutely do this in CSS with `display: none`. React does have third-party solutions that mimic media queries, but those solutions don't work well with server-side rendering (a technique in which the HTML is pre-generated).
>
> Next, there are interesting performance tradeoffs. It is considerably faster for the browser to show or hide an element with `display: none` than it is for React (or similar) to reconcile, and for the browser to create and append a chunk of HTML. The flip-side is that an element that is hidden with `display: none` still hogs memory, just like an element that is fully visible. An un-rendered element truly doesn't exist, and so it consumes no memory.
>
> If you have many many items and only one needs to be visible at once (eg. an expandable "Frequently Asked Questions" widget), you may wish to conserve memory and only render one at a time. On the flip-side, if you plan to animate an element right after showing it (eg. a fade-in), your transition might be smoother if the element already exists in the DOM.
>
> It's fun thinking about this stuff, but ultimately it's not worth losing sleep over; in most cases, either option is fine. Rather than try and pre-optimize for performance, it's better to wait and see where the bottlenecks in your application are, and solve for them.

## Visibility: hidden

The `visibility` property allows you to hide an element, but in a slightly different way. It's like a cloak of invisibility; the item can't be seen, but it's still there, taking up space.

This property isn't as commonly used, because generally you don't want a big hole in your UI! But sometimes, it's helpful to be able to "hold space open" for an element that will soon become visible.

```html
<style>
  .answer {
    visibility: hidden;
  }
  
  /*
    Show the answer when hovered or focused
  */
  .answer-wrapper:hover .answer,
  .answer-wrapper:focus .answer {
    visibility: visible;
  }
</style>

<h2>Question: What was the first feature-length animated film ever released?</h2>
<p>Answer:
  <button class="answer-wrapper">
    <span class="answer">
      Snow White and the Seven Dwarfs
    </span>
  </button>
</p>
```

In this example, you can mouse over the answer area to reveal the answer. This works by toggling `visibility` from `hidden` to `visible` (the default value).

How does this compare to `display: none`? Try switching it out and see what changes.

Also, what happens when you change the answer? Try switching it to just "Snow White".

Sometimes, having an element control its parent's layout without being visible can be useful!

There's one other really cool thing about `visibility: hidden`. **It can be selectively undone by children.**

```html
<style>
  section {
    visibility: hidden;
  }

  .button.two {
    visibility: visible;
  }
</style>

<section>
  <button class="button one">
    First Button
  </button>
  <button class="button two">
    Second Button
  </button>
  <button class="button three">
    Third Button
  </button>
</section>
```

In this example, we've hidden the parent `section`, but chosen to reveal a specific child, the second button. This is *unusual*; the same can't be done with any of the other methods on this page. Usually, when a parent is hidden, all of its children will also be hidden, and there's no way around it.

## Opacity

Finally, there's opacity!

Unlike the other options, *opacity is not binary*. We can flip it from 1 to 0 to fully hide an element, but we can use fractional values to make it semi-transparent.

```html
<style>
  .flourish {
    opacity: 0.5;
  }
</style>

<section>
  <div class="flourish"></div>
  <div class="flourish two"></div>
</section>
```

Unsurprisingly, hiding an element with opacity does not remove it from flow. In fact, items hidden with opacity aren't *really* hidden:

- Buttons can still be clicked
- Text is still selectable
- Form elements can still be focused

If we're not careful, we can introduce accessibility issues: imagine we hide a set of buttons, but keyboard users will still be able to tab through them, without knowing where their focus is! Opacity on its own is not a great way to hide something from view.

Opacity is helpful when:

- An item needs to be semi-visible
- An item's visibility needs to be animated, fading in and out

We'll learn more about animations in [Module 8](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions).

## Accessibility

We've seen how to hide elements visually, using a few different methods. But not everyone who uses the web views it on a screen. We also need to consider how to make the best possible experience for folks using screen readers.

### Hiding from screens

Let's look at how to hide an element from screens, but keep it discoverable for folks using a screen reader.

> Video skipped.

Here's the playground from the video:

```html
import { Settings, HelpCircle } from 'react-feather';

const visuallyHidden = {
  position: 'absolute',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  height: '1px',
  width: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
}

const App = () => (
  <>
    <button>
      <span style={visuallyHidden}>
        Contact support
      </span>
      <HelpCircle />
    </button>
    <button>
      <span style={visuallyHidden}>
        Access settings
      </span>
      <Settings />
    </button>
  </>
);

export default App;
```

Here's the snippet in pure CSS:

```css
.visually-hidden {
  position: absolute;
  overflow: hidden;
  clip: rect(0 0 0 0);
  height: 1px;
  width: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
}
```

The `clip` property is a legacy alias for `clip-path`. `clip-path` allows us to cut shapes out of our elements; we'll explore it more in [Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08-clip-path).

And finally, [check out my custom `VisuallyHidden` component](https://www.joshwcomeau.com/snippets/react-components/visually-hidden/).

> aria-label?
>
> There's another common way to add annotations for screen readers: through the `aria-label` HTML attribute:
>
> ```jsx
> <button aria-label="Contact support">
>   <HelpCircle />
> </button>
> ```
>
> This solution works, but not quite as well as the Visually Hidden approach.
>
> I'm not an accessibility expert, so I don’t know all of the potential issues, but one example is that [automatic translation services](https://adrianroselli.com/2019/11/aria-label-does-not-translate.html) will ignore `aria-label`, but will catch and translate visually-hidden children.
>
> There are times where ARIA attributes are necessary, but as a general rule, if we *can* use the visually hidden approach, we should. The experience will be more accessible.

### Hiding from screen readers

The `.visually-hidden` snippet lets us hide content from sighted users while keeping it around for folks using screen readers. But what if we want to do the opposite?

Sometimes, a DOM node serves some sort of cosmetic purpose, but we don't want its content to be accessible for folks using screen readers. We occasionally need to tell screen readers to ignore some markup.

For example: later in the course, we'll learn how to create this [rising link effect](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.04-exercises#rising-nav-link):

In order for this effect to work, we need to duplicate the text content, something like this:

```html
<a href="/">
  Go Home
  <span class="revealed">
    Go Home
  </span>
</a>
```

A screen reader will read this as "Go home go home", which isn't ideal!

We can tell screen readers to ignore an element using the `aria-hidden` attribute:

```html
<a href="/">
  Go Home
  <span class="revealed" aria-hidden="true">
    Go Home
  </span>
</a>
```

This property has no effect on the layout / visual presentation. It's used exclusively by screen reader software.

> Be careful when focusable elements are concerned!
>
> The `aria-hidden` directive will keep the text within from being read aloud, but it won't remove any descendants from the tab order.
>
> For example:
>
> ```html
> <p aria-hidden="true">
>   This paragraph contains <a href="/">a link</a>.
> </p>
> ```
>
> As a screen reader user tabs through the elements on the page, they'll still be able to access the link inside that paragraph.
>
> Fortunately, a new "inert" attribute allows us to indicate to screen-readers to ignore interactive content:
>
> ```html
> <p inert aria-hidden="true">
>   This paragraph contains <a href="/">a link</a>.
> </p>
> ```
>
> This property has broad browser support, supported in [all modern browsers since early 2023](https://caniuse.com/mdn-api_htmlelement_inert). There's also a [WICG polyfill](https://github.com/WICG/inert) you can use, if you need 100% browser support.
