# Media Queries

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/04-media-queries

When it comes to building responsive interfaces, the *media query* is the primary tool in our toolbox.

As a refresher, here's what the syntax looks like:

The `@media` keyword is known as an "at-rule". at-rules are a special kind of CSS statement that changes behaviour. There are a handful of at-rules that all do different things; another example is `@keyframes`, which allows you to define an animation sequence.

Media queries selectively apply rules based on one or more conditions. In this case, we're saying that the `.signup-button` selector should adopt an additional declaration when the viewport is 400px wide or less.

**Notice that the button always has pink text**. Media queries allow us to *merge* rules together. We're not picking "one or the other"—when the viewport is 400px or smaller, declarations from both rules will apply:

```
color: deeppink;
font-size: 2rem;
```

Media queries are really like *if* statements in JavaScript. We can think of it like this:

```js
let signupButtonStyles = {
  color: 'deeppink',
  fontSize: '1rem'
}

if (windowWidth <= 400) {
  signupButtonStyles.fontSize = '2rem';
}
```

It's also important to note that **media queries don't affect specificity**. The only reason that `font-size: 2rem` beats `font-size: 1rem` is because it comes later. Notice what happens when the order is flipped:

```html
<style>
  @media (max-width: 400px) {
    .signup-button {
      font-size: 2rem;
    }
  }
  
  .signup-button {
    color: deeppink;
    font-size: 1rem;
  }
</style>

<button class="signup-button">
  Sign Up
</button>
```

The button never changes size, because the `font-size: 2rem` declaration is *always* overwritten by the `font-size: 1rem` declaration.

In JS terms, it's as if we had done this:

```js
let signupButtonStyles = {}

if (windowWidth <= 400) {
  signupButtonStyles.fontSize = '2rem';
}

signupButtonStyles.color = 'deeppink';
signupButtonStyles.fontSize = '1rem';
```

## With styled-components

Here's how we use a media query with styled-components:

```jsx
const SignupButton = styled.button`
  color: deeppink;
  font-size: 1rem;

  @media (max-width: 400px) {
    font-size: 2rem;
  }
`;
```

styled-components allows us to nest media queries within our component definitions.

This might seem like a small thing, but it **totally changes our mental model** when it comes to styling. With regular media queries, declarations are grouped by viewport size:

```css
/* All mobile styles */
.wrapper {
  padding: 8px;
  border: 2px solid;
}
.button {
  font-size: 1rem;
}
h2.title {
  font-size: 2rem;
}

/* All tablet styles */
@media (min-width: 550px) {
  .wrapper {
    padding: 16px;
    border: 3px solid;
  }
  h2.title {
    font-size: 2.5rem;
  }
}

/* All desktop styles */
@media (min-width: 1100px) {
  .button {
    font-size: 1.5rem;
  }

  h2.title {
    font-size: 3em;
  }
}
```

With styled-components, all of the declarations for an element are in the same spot:

```jsx
// All Wrapper styles
const Wrapper = styled.div`
  padding: 8px;
  border: 2px solid;

  @media (min-width: 550px) {
    padding: 16px;
    border: 3px solid;
  }
`;

// All Button styles
const Button = styled.button`
  font-size: 1rem;

  @media (min-width: 1100px) {
    font-size: 1.5rem;
  }
`;

// All Title styles
const Title = styled.h2`
  font-size: 2rem;

  @media (min-width: 550px) {
    font-size: 2.5rem;
  }

  @media (min-width: 1100px) {
    font-size: 3rem;
  }
`;
```

This pattern makes it way easier to reason about which styles apply to which elements. Everything you need to know, in 1 place.

Fortunately, **this "nested media queries" thing is not unique to styled-components.** CSS preprocessors like Sass also support nested media queries. I suggest using this pattern if your tool allows for it.

## Mobile-first vs desktop-first

There are two distinct ways we can write the media query we saw above:

```css
.signup-button {
  color: deeppink;
  font-size: 1rem;
}

@media (max-width: 400px) {
  .signup-button {
    font-size: 2rem;
  }
}
```

```css
.signup-button {
  color: deeppink;
  font-size: 2rem;
}

@media (min-width: 401px) {
  .signup-button {
    font-size: 1rem;
  }
}
```

The first snippet is known as **desktop-first**, since our default styles (the ones not inside `@media`) target desktop devices, and then we specify overrides for mobile devices. By contrast, the second snippet is **mobile-first**, since the main styles are for mobile devices (400px or smaller).

To be clear, *the end result is the same*. These are two different roads to the same place. But the mental model is different.

> Which should I use?
>
> When starting a new project, you'll need to pick whether you take a desktop-first or a mobile-first approach.
>
> Honestly, I don't believe that there is a single "right" answer to this question. This is one of those unsatisfying "it depends" situations.
>
> Here's how I think about it:
>

>
> If the project will be viewed primarily by folks on mobile devices, it makes sense to go mobile-first. This is becoming more and more common, as mobile usage eclipses desktop usage, but it depends on the site. When I worked at Khan Academy, we had very little mobile traffic, because it was heavily used inside school computer labs and on school-assigned Chromebooks, and because we had a mobile app for mobile users.
>
> Another factor to consider: are you *designing* the project, in addition to implementing it? If so, it can be helpful to think in mobile-first terms, because **it's easier to add than to take away**. If you start from a desktop perspective, you'll need to find a way to shrink everything for mobile, which can be really tricky. Better to start from mobile, and work your way up.
>
> Ultimately, though, the most important thing is to **be consistent with the approach.** If you decide to build mobile-first, you should almost always use `min-width` media queries. It can be very confusing if you mix `min-width` and `max-width` media queries.

### Mixing patterns

Here's a pattern I *try* to avoid:

```html
<style>
  @media (max-width: 600px) {
    .desktop-button {
      display: none;
    }
  }

  @media (min-width: 601px) {
    .mobile-button {
      display: none;
    }
  }
</style>

<button class="desktop-button">
  Click me
</button>
<button class="mobile-button">
  Tap me
</button>
```

This code is designed to "toggle" between two buttons: on mobile, the `.mobile-button` is shown. On desktop, `.mobile-button` is hidden and `.desktop-button` is shown instead.

One minor problem is that fractional viewport widths (eg. 600.5px) *are* possible, according to the specification. I've seen this firsthand when the page is embedded in an iframe, but there may be other situations that lead to non-integer viewport widths.

But here's the real reason I try not to do this: It complicates the mental model.

I believe that our applications should be either mobile-first or desktop-first. If we consistently use a single set of media queries, it'll help us quickly scan chunks of CSS to understand the structure.

How would we solve this problem without mixing queries? Here's how I'd structure this:

```css
.desktop-button {
  display: none;
}

@media (min-width: 601px) {
  .desktop-button {
    display: revert;
  }

  .mobile-button {
    display: none;
  }
}
```

`revert` is a special keyword that restores the property to its default value. It's a way of undoing the `display: none` set outside the media query.

Alternatively, if the application is desktop-first, it would look like this:

```css
.mobile-button {
  display: none;
}

@media (max-width: 600px) {
  .mobile-button {
    display: revert;
  }

  .desktop-button {
    display: none;
  }
}
```

Structuring things this way is more verbose, but I think it's worth it.

That said, there are exceptions. Sometimes, it's just too much trouble to structure things this way.

For example, if we have a completely different layout that only exists on tablet, it can be nice to wrap it in a "tablet only" media query:

```css
@media (min-width: 500px) and (max-width: 1023px) {
  .wrapper {
    display: flex;
    flex-direction: row;
    gap: 32px;
    align-items: flex-start;
    justify-content: center;
  }

  .wrapper:first-child {
    width: 200px;
    min-height: 200px;
  }
}
```

It *is* possible to rewrite this to only use `min-width`, but it would ultimately make the CSS harder to understand.

Ultimately, this comes down to judgment and intuition, and the only way to build that intuition is to experiment. Try both approaches, and see what works best for you in your applications!

## Media queries and units

When creating `min-width` / `max-width` media queries, should we use pixels? Or maybe another unit, like rems?

```css
/* Should we do this: */
@media (min-width: 800px) {
  }

/* …Or this: */
@media (min-width: 50rem) {
}
```

**What's the difference?** As we learned in [Module 1](https://courses.joshwcomeau.com/css-for-js/00-recap/06-units), the `rem` unit is equal to 16px by default, but can be redefined, either by the developer *or by the end user.*

Suppose the user has poor vision, and they want to boost the size of text. They go into their browser settings, and crank up the baseline font size to 32px. Now, each `rem` unit is equal to 32px instead of 16px.

And so here's the question: **Should our media queries be affected by the user's chosen baseline font size?**

For a long time, I thought the answer was “no”, and I used pixels for all media queries. But over the past few months, I've reconsidered this position.

To help me explain why, let's use this course platform as an example. In this example, they've cranked the baseline font size to 32px:

### Pixel Media Query

![The desktop layout is used, with HUGE text, and not much space for it](../../images/06_responsive_css_04_01_the_desktop_layout_is_used_with_huge_text_and_not_much_space_for_it.png)

### Rem Media Query

![The mobile layout is used, with HUGE text, and plenty of space for it](../../images/06_responsive_css_04_02_the_mobile_layout_is_used_with_huge_text_and_plenty_of_space_for_it.png)

Toggle

Expand

With pixel-based media queries, we stick with the desktop layout no matter what the user does with their default font size. When cranked to 32px, it means we wind up with a really cramped layout: the sidebar expands and fills half of the screen (since it uses a rem-based width).

When we use rem-based media queries, we flip to the *mobile* view (even though they're using a desktop-sized window). The large text has more room to breathe, and it's generally just a much better experience.

For this reason, **I recommend using `rem` media queries in most situations.**

You can also use `em` instead of `rem`; the two units function exactly the same way, when it comes to media queries.

For more information, check out my blog post, [“The Surprising Truth about Pixels and Accessibility”](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/#media-queries).

> Do as I say, not as I said
>
> I started using rem-based media queries in my own work in mid-2022. Unfortunately, this course was created *before* this point. As a result, some lessons in this course will still use pixel-based media queries. Sorry for any confusion!
