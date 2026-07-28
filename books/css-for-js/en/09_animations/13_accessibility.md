# Accessibility

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/12-accessibility

Animations are an important part of the user experience, but not everyone experiences them the same way. For some folks, certain kinds of motion can trigger physical symptoms like nausea, dizziness, and malaise.

Modern operating systems offer a remedy for this: users can opt out of animations. The setting is meant primarily for the OS, but websites and web applications can now access that value and use it in our CSS and JS.

It's our job to check and respect that value. In this lesson, we'll learn how.

## Vestibular disorders

The human body is comprised of many different systems responsible for regulating and managing this whole being-alive thing. One of those systems is called the *vestibular system*. It includes the inner ear and parts of the brain, and it manages our sense of balance.

You know when you spin really fast and it makes you dizzy? By spinning, you're sloshing fluid around in your inner ear, and the brain uses that fluid to help it figure out which direction is “up”.

When you spin around in circles, your brain receives incompatible information from different sources: your ear-fluid is claiming one thing, while your eyes are claiming another. This dissonance is super disorienting and unpleasant.

For most people, unless you're intentionally trying to confuse this system, it works properly, and you can move through your life trusting that it will keep you upright. But for others, this system is not always trustworthy—a vestibular disorder causes the vestibular system to feed the brain bad information.

The most commonly-known symptom of this is *vertigo*; all of a sudden, someone will feel like gravity is pulling them in the wrong direction. This is just one way that vestibular disorders can manifest.

Troublingly, animations can be a trigger for some folks, leading to a whole range of unpleasant side-effects: vertigo, dizziness, nausea, headaches, malaise. It can feel as if our website is reaching out and spinning the person in their office chair. 😬

It is estimated that up to 35% of adults 40+ in the US have experienced some form of vestibular dysfunction, with 5% reporting chronic problems ([source](https://vestibular.org/understanding-vestibular-disorder)).

We shouldn't forget about these people when developing animations.

## Opting out of animations

For a few years now, operating systems have been letting users request a motion-free experience, typically within the Accessibility settings:

![Screenshot of the macOS accessibility settings](../../images/09_animations_13_01_screenshot_of_the_macos_accessibility_settings.png)

Happily, this setting now exists in all mainstream operating systems, including desktop (macOS 10.12+, Windows 7+, Linux) and mobile (iOS, Android 9+). You can google "reduce animations [operating system]" to find the specific instructions for your device.

Originally, this setting was used exclusively by the operating system; when the box was ticked, macOS would disable motion-heavy animations, like the "genie" animation when minimizing/maximizing windows.

Apple added a media query that Safari could use to hook into this setting: `prefers-reduced-motion`. In the years since, other browsers and operating systems have followed suit. Today, [browser support is very good](https://caniuse.com/?search=prefers-reduced-motion).

What about for folks using Internet Explorer, or a really old version of their operating system? We'll structure things in a way so that if the feature is unsupported, animations will be disabled by default.

### Accessing in CSS

To tell if they've requested reduced motion, we can use a media query:

```css
.fancy-box {
  width: 100px;
  height: 100px;
  transform: scale(1);
  transition: transform 300ms;
}

.fancy-box:hover {
  transform: scale(1.2);
}

@media (prefers-reduced-motion: reduce) {
  .fancy-box {
    transition: none;
  }
}
```

If they've ticked the "reduce animations" checkbox, `prefers-reduced-motion` will be set to `reduce`. The CSS rules in that media query will apply, disabling the transition on our `.fancy-box` selector.

In this case, we're starting from a place of animations being enabled, and explicitly disabling them based on a media query. A better mental model is to think in terms of the reverse: start **without animations**, and enable them if the user wishes:

```css
.fancy-box {
  width: 100px;
  height: 100px;
  transform: scale(1);
  /* No more `transition` here! */
}

.fancy-box:hover {
  transform: scale(1.2);
}

@media (prefers-reduced-motion: no-preference) {
  .fancy-box {
    transition: transform 300ms;
  }
}
```

To be clear, `no-preference` is the default value. If a user has never fiddled with their accessibility settings, `prefers-reduced-motion` will be set to `no-preference`.

By switching it up so that the `transition` is set from within a media query, we ensure that the animation is disabled *by default* for users on browsers/devices that don't support this property. Browsers ignore CSS inside unrecognized media queries, so it's as if this `transition` doesn't exist for them.

> Globally unsetting animations
>
> You might be wondering: why do this on a case-by-case basis? Can't we disable all animations globally for folks who opt out of animations?
>
> I have seen some folks sharing a snippet that aims to do this:
>
> ```css
> @media (prefers-reduced-motion: reduce) {
>   * {
>     animation-duration: 0.01ms !important;
>     animation-iteration-count: 1 !important;
>     transition-duration: 0.01ms !important;
>     scroll-behavior: auto !important;
>   }
> }
> ```
>
> This works by reducing all animations to be essentially instantaneous, and using `!important` to ensure that this value overwrites everything else. `0.01ms` is chosen instead of `0ms` because some older browsers consider 0 milliseconds a falsy/null value.
>
> I don't recommend this approach, for a few reasons:
>
> 1. It won't help folks using older browsers/operating systems, since animations will be enabled by default if the
>
>   prefers-reduced-motion
>
>   media query isn't supported.
> 2. This approach can actually backfire and cause rapid, dizzying motion if certain JS animation libraries (eg. React Spring) are used.
> 3. We don't necessarily want to disable
>
>   all
>
>   animations. More on this below.
>
> The best thing to do is to periodically test our products with the "prefers-reduced-motion" setting enabled, to make sure that everything is working as intended.

### Accessing in JavaScript

The media query shown above works great for animations that take place entirely from within CSS (eg. transitions, keyframe animations). However, there are many types of animations that cannot be done entirely through CSS:

- Animations using spring physics.
- Animations involving the cursor coordinates, scroll position, or other “environment” factors.
  
  *
- HTML5 Canvas animations.
- Certain kinds of SVG animations.

Fortunately, we can access the value of the media query from within JS. Here's a snippet:

```js
function getPrefersReducedMotion() {
  const mediaQueryList = window.matchMedia(
    '(prefers-reduced-motion: no-preference)'
  );

  const prefersReducedMotion = !mediaQueryList.matches;

  return prefersReducedMotion;
}
```

This function will return `true` if the user prefers reduced motion (has ticked the "reduce motion" checkbox), *or* they're using an older browser and we don't know what their true preference is. If it returns `false`, it means the user has no preference, and we should enable our animations.

We can also use event listeners to update this value when it changes:

```js
const mediaQueryList =
  window.matchMedia('(prefers-reduced-motion: no-preference)');

let prefersReducedMotion = getPrefersReducedMotion();

// Update the variable whenever the value changes:
mediaQueryList.addEventListener('change', () => {
  prefersReducedMotion = getPrefersReducedMotion();
});
```

This listener will fire when the user toggles the "Reduce motion" checkbox in their operating system.

We want to listen for this event, because we want to immediately terminate animations if the user toggles the box, even if the page has already loaded / the animation is in progress.

### Accessing in React

If you want to use this value in your React applications, you can create a custom hook based on this JS logic.

There are some caveats, especially around server-side rendering. I wrote a blog post on this topic, [“Accessible Animations in React”](https://joshwcomeau.com/react/prefers-reduced-motion/#the-hook). Check it out if you're a React developer!

## Motion vs. Animation

Not all animations involve motion. For example, we might fade something in, or change an element's text color. Nothing "moves" in those animations.

I've read through interviews with folks with vestibular disorders, and the most common triggers tend to be pretty elaborate movement: for example, a multi-layered parallax animation, or a page-wide transition. Big sweeping movements.

Should we disable *all* animations? Or only the ones with significant motion?

I am not enough of an expert to be able to provide a definitive answer, but I can share how I think about it.

If an element moves more than a few pixels, I'll disable it using the techniques discussed in this lesson. And if an element's opacity changes in a way that can *suggest* motion (eg. a staggered fade between multiple elements), I'll disable that as well. But I don't disable color changes, or small bits of fading-in-and-out. And if an element only moves a few pixels (eg. a button on hover), I might keep that in as well.

Intuit has an interesting approach to this problem: they switch animations to "light-weight" alternatives. Here's an example:

![A side-by-side comparison of two number counters, one with much-busier animation](../../images/09_animations_13_02_a_side_by_side_comparison_of_two_number_counters_one_with_much_busier_animation.gif)

How much motion is acceptable? It's a difficult question to answer, because everyone's different. From the research I've done, small bits of motion like this don't seem to bother most people with vestibular issues. But I personally prefer to err on the side of caution; I'd rather disable too many animations than too few.

> In-app settings?
>
> Some applications, like Duolingo and Discord, have a specific user setting to disable animation.
>
> While this might feel redundant in a world with widely-supported "prefers reduced motion", there is a good argument for keeping a user setting.
>
> This allows us to create 3 different groups:
>
> 1. The standard experience: full animations.
> 2. Folks who have ticked "reduce motion" in the OS: the most problematic animations are removed, or switched to lighter alternatives.
> 3. Folks who disable animations in the in-app settings: no animations at all.
>
> This is a significant maintenance overhead, and probably not worth it for most applications. But if you want to build a world-class user experience, this is the sort of small detail that can go a long way.
