# Intro to Motion

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/01-framer-motion

A while back, I published a blog post, [An Interactive Guide to Flexbox](https://www.joshwcomeau.com/css/interactive-guide-to-flexbox/). It includes these interactive demo units:

Show Primary Axis

Hello

to

the

World

Primary Axis

Primary Axis

flex-direction

row

column

row

justify-content

flex-start

center

flex-end

space-between

space-around

space-evenly

flex-start

align-items

stretch

flex-start

center

flex-end

stretch

**Try fiddling with some of the controls along the bottom.** The 4 child boxes rearrange themselves, growing and sliding as-needed to match the selected parameters.

It might not seem like much, but this sort of animation has historically been *incredibly* difficult to implement.

You might think you could solve this with a CSS transition, but sadly, it doesn't work:

```css
.wrapper {
  display: flex;
  justify-content: center;
  /* 🚫 Won't do anything: */
  transition: justify-content 500ms;
}
```

CSS transitions allow us to smoothly interpolate between discrete numerical values. We can transition `opacity` from `0.5` to `1`, or we can transition `width` from `200px` to `1000px`. But we can't transition layout properties like `justify-content`. It also can't animate DOM tree changes, like an element getting moved from one parent to another, or being reordered in the DOM.

In 2016, I decided I wanted to contribute a solution in this space. I built an animation library called [react-flip-move](https://www.npmjs.com/package/react-flip-move), which tackles a very specific problem: list re-ordering.

It can handle situations like this:

I put a *lot* of work into my library, dozens and dozens of hours. It gave me an appreciation for how dastardly these problems are. It's incredibly complex.

A few years ago, I heard about a new animation library, [Motion](https://motion.dev/). **And honestly, it totally blew my mind.**

It's *so much more powerful* than my little animation library. It can tackle stuff that seemed absolutely impossible to me. It's incredible.

In the years since, I've used Motion for all kinds of stuff. It's become an indispensable part of my toolbox. It powers the Flexbox demo you saw above, along with many other interactive demos I've created. I use it in my [Gradient Generator](https://www.joshwcomeau.com/gradient-generator/), as well as in my [JavaScript Operator Lookup](https://www.joshwcomeau.com/operator-lookup/) tool:

**Now, I should warn you:** Motion has a pretty steep learning curve. It takes a lot of practice to truly become comfortable with how it works.

In this module, I don't want to stick to beginner-friendly examples. I want to show you the *really cool* stuff, the sorts of things I actually do in my work. As a result, the exercises in this module will likely be quite challenging.

I'll help you build a foundation with Motion, and hopefully give you a sense of what's possible with this tool. But to *really* become a Motion expert, you'll need to keep practicing.

I'm *pumped* to show you what we can do with Motion. Let's do this!

> Renamed to “Motion”!
>
> In late 2024, Framer Motion was [renamed to Motion](https://motion.dev/blog/framer-motion-is-now-independent-introducing-motion). Its creator, Matt Perry, acquired the rights to this tool from his former employer, Framer.
>
> This is a wonderful thing, in my opinion! The name “Framer Motion” confused lots of developers, because Framer is thought of as a prototyping tool, and this gave the impression that Framer Motion wasn’t a production-ready tool.
>
> At the same time, Motion has grown a bit beyond React. There are now Vue bindings available, and even some vanilla JS stuff (though the main feature we’ll talk about in this module, layout animation, isn’t available in the vanilla JS version).
>
> The videos in this module were filmed before this change, so you’ll see me refer to it as “Framer Motion” from time to time. Fortunately, the API itself hasn’t changed, so all of the stuff we cover is still relevant and up-to-date.
>
> As far as I know, the only thing you’ll have to change is the NPM imports. Everything else should stay the same:
>
> ```js
> // Change this...
> import { motion } from 'framer-motion';
>
> // ...to this:
> import { motion } from 'motion/react';
> ```
