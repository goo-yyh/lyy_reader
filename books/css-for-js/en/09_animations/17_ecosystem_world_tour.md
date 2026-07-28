# Ecosystem World Tour

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/16-ecosystem-world-tour

As we did in [Module 3](https://courses.joshwcomeau.com/css-for-js/03-components/02-ecosystem-world-tour), this lesson takes a look at the modern landscape, this time with a focus on animation. We'll look at different libraries and APIs, with the goal of helping you understand what your options are, and how to get started with them.

Unfortunately, this list is a bit React-heavy, for the simple reason that it's what I know best. I'm not as familiar with other UI frameworks, and sadly many of the animation packages are often framework-specific.

As before, **this is based on my personal experience and opinions**. Plenty of very-smart people will likely disagree with me on certain aspects. This isn't meant to be either objective or definitive. My hope is that this can point you in the right direction, and you can do your own research and experimentation.

Also: this lesson is at the very end of this module for a reason: it's important to get comfortable with the basics of CSS animation first!

## The Web Animations API

The Web Animations API is a low-level animation API built into the browser. We can build animation sequences and control them from within JavaScript.

It mirrors the `@keyframes` API. Here's a quick example:

```js
const elem = document.querySelector('.box');

const frames = [
  { opacity: 0, transform: 'translateY(100%)' },
  { opacity: 1, transform: 'translateY(0%)' },
];

elem.animate(
  frames,
  {
    duration: 1000,
    iterations: Infinity,
  }
);
```

This is equivalent to the following CSS animation:

```css
@keyframes pop-in {
  from {
    opacity: 0;
    transform: translateY(100%);
  }

  to {
    opacity: 1;
    transform: translateY(0%);
  }
}

.box {
  animation: pop-in 1000ms infinite;
}
```

For the most part, the Web Animations API can be thought of as "CSS keyframe animations in JavaScript". Under the hood, the Web Animations API even uses the same low-level implementation as keyframe animations, so their performance characteristics are identical.

But there *are* some things that are different between the two.

The most significant, IMO, is that the Web Animations API will let us apply a single timing function for *the whole* animation. Each step isn't given its own easing, by default.

```html
<div class="box js"></div>
<div class="box css"></div>

<script>
  const elem = document.querySelector('.box.js');

  const frames = [
    { transform: 'translate(-20px, -10px)' },
    { transform: 'translate(0px, 10px)' },
    { transform: 'translate(20px, -10px)' },
    { transform: 'translate(-20px, -10px)' },
  ]
  
  elem.animate(
    frames,
    {
      duration: 2000,
      iterations: Infinity,
      easing: 'ease',
    }
  )
</script>
```

The box on the left uses the Web Animations API, and so the *entire animation* uses a single easing curve. The box on the right uses keyframe animations, and so each step in the sequence is given its own ease.

We can also apply custom timing functions to each step in the Web Animations API:

```html
<div class="box"></div>

<script>
  const elem = document.querySelector('.box');

  const frames = [
    {
      transform: 'translate(-20px, -10px)',
      // 👇 Easing on each step:
      easing: 'ease-out',
    },
    {
      transform: 'translate(0px, 10px)',
      easing: 'ease-in',
    },
    {
      transform: 'translate(20px, -10px)',
      easing: 'ease-out',
    },
    { transform: 'translate(-20px, -10px)' },
  ]
  
  elem.animate(
    frames,
    {
      duration: 2000,
      iterations: Infinity,
      easing: 'ease',
    }
  )
</script>
```

**Pros:**

- It's built into the browser, so no hefty package needs to be included in your bundle.
- It has good performance, and won't be affected by any work happening in the JS main thread.
- It has
  
  solid browser support
  
  .
- It allows a bit more customization compared to CSS keyframe animations.

**Cons:**

- It's not fundamentally different from CSS keyframe animations. It doesn't really let you do anything "new".
- Frustratingly, there are lots of subtle differences between keyframe animations and the Web Animations API for you to get tripped up by. For example, the default timing function is "linear" instead of "ease". And in order to change the timing function, you set
  
  easing
  
  instead of
  
  animationTimingFunction
  
  .

**Resources:**

- Using the Web Animations API
  
  , on MDN
- CSS Animations vs. Web Animations API
  
  , on CSS Tricks

## Motion

Motion (formerly known as “Framer Motion”) is an **incredible** piece of technology.

Motion is a production-ready library for React. It does a lot of things, but the most impressive and noteworthy thing is that it can animate CSS properties that aren't normally able to be animated.

For example: earlier in this course, we saw these Flexbox visualizers:

Hello

to

the

World

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row

Show axis labels

justify-content: flex-start

justify-content: flex-end

justify-content: center

justify-content: space-between

justify-content: space-around

justify-content: space-evenly

justify-content: flex-start

align-items: stretch

align-items: flex-start

align-items: flex-end

align-items: center

align-items: baseline

align-items: stretch

In "real life", when we change Flexbox properties, that transition can't be animated. `transition: justify-content 300ms` has no effect. But I've done it here, using Motion.

Motion works by calculating a complex sequence of transforms required to interpolate between the start and end positions. This is known as *the FLIP technique*. As someone who built a FLIP-based library myself, let me tell you: this stuff is ridiculously hard.

Because it uses transforms, the animations are highly performant. Even if we *could* animate Flexbox properties, they wouldn't be this smooth.

It's not limited to Flexbox, either. Motion can animate just about *any* CSS change. If your element goes from being a child in a Grid container to setting `position: absolute; top: 50px`, Motion can animate that transition.

It can even animate transitions **between components**.

Here's an example from their docs:

Here's the wild thing: we aren't actually "moving" the smaller cards to the center of the screen. The center card is a completely different component, with completely different HTML elements. *Motion is magic.*

**Pros:**

- Can animate all kinds of things that would normally not be animatable, leading to next-level user experiences. We can build stuff that would have been unimaginably complex, just a year or two ago.
- Uses hardware-accelerated transforms for performant transitions.
- Supports using spring physics instead of Bézier curves (discussed below).
- Ties in beautifully with React. Can add sophisticated animations in a remarkably small amount of code.

**Cons:**

- All of that magic comes at a cost:
  
  according to Bundle Phobia
  
  , the package weighs ~42kB gzip.
- Like all JS-based animation libraries, the animation might run choppy if the main thread becomes occupied.
- Only works with React.

**Resources:**

- More on Motion in the Treasure Trove
- Official site / docs
- Github

## React Spring

React Spring allows us to model our animations based on spring physics, rather than Bézier curves.

Spring physics are an entirely different model for running animations. When we work with spring physics, we don't pick a duration for our animations; instead, we configure the characteristics of a spring.

Why would we want to do this? Because the resulting motion is *incredible.* It feels fluid and realistic. Spring physics are modeled on the natural world, and it convinces our brain in a way that Bézier curves can't fully imitate.

React Spring is the most common way to animate using spring physics in React. They've done *a ton* of work to make an incredibly powerful, highly-configurable library. You can do lots of wild stuff with React Spring, and it's been my go-to library for years.

**Pros:**

- Fluid, organic motion compared with CSS transitions / keyframe animations.
- Highly optimized performance.
- Relatively small: 19kb gzip,
  
  according to Bundle Phobia
  
  .
- A rich API with lots of advanced options, including wonderful orchestration tools.
- Ties in with an ecosystem created by the same folks. For example, we can use it with
  
  react-use-gesture
  
  to create the card-grabbing animation above, or this one:

- At its core, React Spring is a number generator. This means it can be used for all kinds of animations, not just transitioning CSS properties. For example:

**Cons:**

- It can't do "magic" animations in the way that Motion can. And given that Motion
  
  does
  
  support spring physics, it may be the better choice for your application.
- The learning curve is pretty steep, both with spring physics in general, and this library in particular.
- Like all JS-based animation libraries, the animation might be janky if the main thread becomes occupied.

**Resources:**

- Official site / docs
- Github
- A Friendly Introduction to Spring Physics
  
  , by me!

## GreenSock GSAP

GSAP is one of the oldest and most well-known animation libraries out there.

I personally haven't used it much, but folks like Sarah Drasner [swear by it](https://css-tricks.com/how-to-animate-on-the-web-with-greensock/). It offers advanced Bézier-based easing (much more flexible than the `cubic-bezier` CSS function), and a timeline to manage orchestration (animating multiple elements at specific moments).

In terms of bundle size, it sits right between the two other libraries we've seen (27kb gzip, [according to BundlePhobia](https://bundlephobia.com/package/gsap@3.15.0)), though that number might be artificially low: GSAP has a rich plugin ecosystem, and those plugins may inflate your bundle.

**Pros:**

- Large, active community.
- Can be used with any framework, not just React.
- Highly optimized performance.
- Rich plugin ecosystem for things like adding scroll-based triggers.
- Probably lots of other things! I'm not familiar enough with it to say.

**Cons:**

- It doesn't support true spring physics.
- Because it's framework-agnostic, it won't tie in as neatly as framework-specific solutions.
- Probably lots of other things! I'm not familiar enough with it to say.

**Resources:**

- Official site / docs
- How to Animate on the Web With GreenSock
  
  , by Sarah Drasner

## Other libraries

There's a *huge* ecosystem out there, and we're just scratching the surface.

That said, there are relatively few tools out there doing truly remarkable things. Most of the libraries I've seen are all about *ergonomics*. They offer a different way to accomplish the same stuff you could do with CSS transitions or keyframe animations.

Once you become comfortable with CSS transitions and keyframe animations, these sorts of tools don't seem to offer as much value. But they come with a cost: you need to spend time learning how to use them, and they increase the size of your JS bundles!

I prefer to focus on tools that let us do things not otherwise possible. CSS doesn't come with a built-in way to use spring physics, so a spring-physics-based library is worthwhile to me.

If you don't use React, I'd encourage you to look for libraries with similar game-changing potential!

(Svelte comes with a bunch of advanced animation stuff built-in. If you're a Svelte dev, you may not need a library!)

> The fundamentals always matter
>
> With amazing tools like Motion, React Spring, and GSAP, you might be wondering: is there any point to using the fundamental animation tools in CSS?
>
> **Yes it is!** I still rely on the CSS `transition` property and CSS keyframe animations a ton.
>
> CSS animations run off the main thread, which means they have an inherent performance advantage over these fancy JS animation libraries. For small, straightforward animations, nothing works better than CSS transitions and animations!
>
> I reach for modern tools in two cases:
>
> - The animation is too complex or sophisticated to be done with CSS (eg. 'crossfading' between DOM elements).
> - The animation is very prominent, and I want to squeeze a bit of extra lush-ness out of it with spring physics.
