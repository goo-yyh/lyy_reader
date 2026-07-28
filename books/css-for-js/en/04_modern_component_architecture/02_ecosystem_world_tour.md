# Ecosystem World Tour

Source: https://courses.joshwcomeau.com/css-for-js/03-components/02-ecosystem-world-tour

## (Optional lesson)

When it comes to writing CSS in a modern JS application, there are *a lot of options*! In my time as a developer, I’ve seen countless CSS libraries and preprocessors come and go. It feels like there’s a new tool every week!

In this optional lesson, we'll take an overview of the various popular styling solutions out there, and talk about their pros and cons.

An important bit of context: **these are my opinions.** I've worked with each of the tools mentioned in this list and my opinions are based on that first-hand experience, but they also aren't objective or universal. Lots of very smart and experienced developers will likely disagree with me, that's just the way it goes.

## Vanilla CSS

**Pros:**

- No tooling means less complexity, no runtime performance costs.
- Modern CSS features make certain library/preprocessor features redundant. For example,
  
  CSS Custom Properties?
  
  are like super-powered versions of Sass variables.

**Cons:**

- Global and unscoped. The CSS you write in one place will be applied everywhere. Using a naming convention like BEM can help, but it's high-friction and prone to failure at scale: naming collisions are still possible, and it requires enormous dedication and willpower to stay 100% consistent with it.
- Requires that you remember to add vendor prefixes for many CSS properties, to ensure optimal browser support.
- Can't easily share data between CSS and JS.
- When it comes to modern JS application development, it feels a bit like a square peg being squeezed into a round hole. CSS is built for documents, not apps.

## Sass / Less

As we saw in this module's introduction, [Sass](https://sass-lang.com/) is a preprocessor that compiles to vanilla CSS. It extends CSS with features like nesting, variables, and iteration.

It's similar in operation to TypeScript: all valid CSS is also valid Sass, and Sass compiles to CSS at build-time, just like TypeScript compiles to JavaScript.

```scss
$font-stack: Helvetica, sans-serif;
$primary-color: #333;

.wrapper {
  font-family: $font-stack;

  h1 {
    font-size: 2rem;
    color: $primary-color;
  }
}
```

I grouped [Less](http://lesscss.org/) into this category because it's quite similar. I've worked with both extensively, and the main difference I remember is that they use different syntax for variables: `@var: 10` vs `$var: 10`.

**Pros:**

- Includes powerful tools like for-loops, mixins, and nesting.
- Has really high developer satisfaction compared with vanilla CSS.

**Cons:**

- Requires a build step (and it's pretty slow in development compared with hot-reloading).
- Because it compiles to CSS, it remains global by nature, and isn't scoped to specific components. It inherits a lot of "cons" from vanilla CSS, such as not automatically vendor-prefixing.
- Everything happens at build time, so it can't react to things in real-time. As we'll learn later on, Sass variables are nowhere near as powerful as CSS variables for this reason.
- Requires native dependencies that can fail or get out-of-date. I can't access my old Sass projects without spending hours dealing with native dependency issues. I can't just
  
  npm install
  
  — it's a real pain.
- CSS has added a bunch of new features over the years, and there have been naming clashes. CSS has a native
  
  min
  
  function now, and it's
  
  way
  
  better than Sass'
  
  min
  
  function, but the keyword is already reserved. There are workarounds, but it's added friction.
- It's becoming less and less popular in the JS scene. While popularity isn't everything, a fading solution will have less community resources, less support, and more potential for trouble.

## CSS Modules

[CSS Modules](https://github.com/css-modules/css-modules) is a tool that allows you to write vanilla CSS, and import it into a JS file.

“CSS Modules” is a name for a very specific third-party project, **not** a built-in CSS feature for modules.

```css
/* App.module.css */
.wrapper {
  background-color: gray;
  min-height: 200px;
}

@media (min-width: 1025px) {
  .wrapper {
    font-size: 1.25rem;
  }
}
```

```jsx
// App.js
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.wrapper}>
      Hello World!
    </div>
  );
}
```

**Pros:**

- Solves scoping and specificity! The
  
  .wrapper
  
  class you write will be globally-unique, even if a different CSS file has a
  
  .wrapper
  
  as well. If you were to
  
  console.log
  
  in the JS file, you'd see something like
  
  .wrapper-abc123
  
  .
- Feels like writing straight-up CSS, which can be nice and familiar.
- Offers a
  
  composes
  
  feature, to extend existing CSS classes.

**Cons:**

- Doesn't really offer any modern convenience features, like autoprefixing.
- Hard to share data between CSS and JS.

CSS Modules are often mixed with [PostCSS](https://postcss.org/), a plugin ecosystem for extending CSS in beneficial ways (autoprefixing, transpiling, etc). This can smooth out the experience a bit, but in my opinion, it still doesn't feel near as nice in a modern JS context as some of the other options.

## Single-file components

Both Vue and Svelte offer a way to create scoped CSS in the same file as your component definition.

```html
// Hello.vue
<template>
  <p>Hello World</p>
</template>

<style scoped>
  p {
    background-color: gray;
    min-height: 200px;
  }

  @media (min-width: 1025px) {
    p {
      font-size: 1.25rem;
    }
  }
</style>
```

This solution reminds me *a lot* of CSS Modules, and the pros and cons are essentially the same: we can scope our CSS to our component and not have to worry about fallible naming methodologies, but it doesn't help us share data or state between JS and CSS. It feels a lot like writing vanilla CSS, for better or worse.

(Vue added support for [state-driven dynamic CSS](https://v3.vuejs.org/api/sfc-style.html#state-driven-dynamic-css), which uses CSS variables to pass data from JS to CSS, but I haven't personally tried it, so I can't vouch for its effectiveness.)

In my opinion, the biggest benefit compared to similar options is that your styles and markup are written in the same file. This is awesome, and requires way less jumping-around between files. And if your JS framework has a “first-party” way of writing CSS, it’s a good bet that it’s pretty reliable!

## styled-components

As we've already discussed, [styled-components](https://github.com/styled-components/styled-components) is a “CSS-in-JS” solution with a radical idea: every style is also a React component.

```jsx
import styled from 'styled-components';

function App() {
  return (
    <Wrapper>
      Hello World!
    </Wrapper>
  );
}

const Wrapper = styled.div`
  background-color: gray;
  min-height: 200px;

  @media (min-width: 1025px) {
    font-size: 1.25rem;
  }
`;
```

**Pros:**

- Solves scoping and specificity in a magnificent way. This solution is tailor-made for component-driven architectures, and it fits like a glove.
- Feels like writing CSS (since you
  
  are
  
  just writing css!), with some of the quality-of-life improvements from Sass/Less rolled in.
- Offers good solutions for animations and global styles — you can write 100% of your CSS with this tool.
- High developer satisfaction.
- Solid performance.
- In January 2026, it was updated to be
  
  compatible with React Server Components
  
  !

**Cons:**

- While overall usage is
  
  still growing
  
  , there isn’t as much community momentum behind this project, and it’s currently being maintained by a smaller team with less resources.
- Requires a runtime, which adds about 11kb gzip to your bundles, and can potentially slow down initial renders (though in my tests, this effect is negligible in most realistic cases).
- It's primarily a React tool. You
  
  can
  
  use styled-components with
  
  Vue
  
  and possibly other frameworks, but those communities will be much smaller.
- Obfuscates the underlying markup tags, which can make it harder to get a sense of the HTML semantics at a glance.

> CSS-in-JS and haters
>
> styled-components is a “CSS-in-JS” tool. This means that the CSS is being created using JavaScript, either in the browser or during compile.
>
> The name “CSS-in-JS” has always bothered me—it's a misnomer! It makes it sound like we've come up with some pure-JavaScript way of doing styling. Nothing could be further from the truth: we're still writing 100% legitimate full-fat CSS. JS is the *delivery mechanism* for our CSS, that's all.

## Emotion

[Emotion](https://emotion.sh/docs/introduction) emerged shortly after styled-components, featuring a *very similar* API, but with improved performance characteristics.

Over time, the performance difference has disappeared (both libraries are extremely fast), and Emotion has grown to be a bit broader in scope.

**Pros:**

- Shares all of styled-components’ pros.
- Can be used without React (albeit with a different syntax).
- Slightly smaller bundle size compared with styled-components: 8.5kb gzip instead of 11kb gzip.

**Cons:**

- Shares all of styled-components’ cons.
- Not as popular or battle-tested as styled-components — according to Github in December 2024, ~320k projects depend on Emotion, while ~2.6m projects use styled-components. So there are almost 10x as many styled-components projects out there.

Ultimately, Emotion is so similar to styled-components that, in my opinion, they’re interchangeable. You can pick either one. I think styled-components makes slightly more sense because of its community size, but it’s not likely to make a big difference.

## Tailwind

[Tailwind](https://tailwindcss.com/) is a utility-first CSS framework.

"Utilities" in this context are short CSS classes that map to specific styles. Here's an example:

```html
<div class="relative z-10 max-w-screen-lg xl:max-w-screen-xl mx-auto">
  Hello World
</div>
```

These classes apply the following CSS to the `div`:

```css
z-index: 10;
position: relative;
max-width: 1024px;
margin-left: auto;
margin-right: auto;
```

**Pros:**

- Tailwind has exploded in popularity over the past few years. It’s become the most popular option on this list.
- Solves scoping and specificity.
- Encourages good habits when it comes to following a design system — instead of specifying sizes in pixels, for example, they're specified in terms of size (
  
  lg
  
  ,
  
  xl
  
  ).
- Includes built-in design tokens (colors, sizes…), which can make it easier to come up with a nice design.
- Can be faster to write, once you get the hang of it.
- Not React-specific.

**Cons:**

- Relatively steep learning curve, compared to other tools.
- Produces a single CSS file for the entire project, which can be hundreds of kilobytes on very large projects. It doesn’t scale as well as other choices on this list.
- Not all CSS can be expressed concisely as utility classes. The Tailwind API has become much more flexible in recent years and most things
  
  can
  
  be expressed, but it can feel messy.
- Adds a lot of "bulk" to your markup. In real-world scenarios, many many classes are required, and this can make it harder to read. For example:

```html
<div
  class="relative col-start-1 col-end-2 sm:col-start-2
  sm:col-end-3 lg:col-start-1 lg:col-span-full
  xl:col-start-2 xl:col-end-3 row-start-2 row-end-3
  xl:row-start-3 xl:row-end-4 self-center pr-8 sm:px-6
  md:px-8 pb-6 md:pb-8 lg:px-0 lg:pb-0 -mt-6 sm:-mt-10
  md:-mt-16 lg:-mt-32 xl:mt-0"
></div>
```

Tailwind tends to be very polarizing: developers love it or hate it.

## Linaria

The most popular CSS-in-JS tools, styled-components and Emotion, both require a runtime. Unfortunately, this strategy doesn’t work as well in modern React with the introduction of React Server Components in 2024. This is kind of a big tangent; if you’re curious, you can read more about it in my blog post, [CSS in React Server Components](https://www.joshwcomeau.com/react/css-in-rsc/).

I recently rebuilt my blog, and I wanted to find a CSS tool that offered the same “styled” API, but without sacrificing any compatibility with React Server Components. I landed on [Linaria](https://github.com/callstack/linaria), a wonderful tool that offers the same great styling API, but instead of working its magic at runtime, it runs during the build step, and compiles to CSS Modules.

**Pros:**

- Offers the same great styling API as styled-components, but without a runtime. This means it adds 0kb to our JavaScript bundle, is just as performant as vanilla CSS in-browser, and is fully compatible with React Server Components.
- Compiles to CSS Modules, one of the most battle-tested and reliable tools out there.

**Cons:**

- Very niche. Despite being one of the oldest CSS-in-JS tools, it never attracted a large user base. The community is tiny.
- React-specific.
- It’s tricky to get it to work with Next.js.
- Because there’s no runtime, certain patterns with styled-components won’t work with Linaria.

## Next-gen CSS-in-JS

Several libraries have popped up, offering a similar API to styled-components, but with a focus on full compatibility with modern React.

Here’s a quick list of options, with my thoughts about them:

- Panda CSS
  
  — This library is probably the most popular of the collection. Under the hood, it compiles to Tailwind-style utility classes. Unfortunately, this is a dealbreaker for me, since it removes the ability to cross-reference classes (something we’ll learn about
  
  later in this module
  
  ).
- Pigment CSS
  
  — This library was built by the Material UI team to serve as a drop-in replacement for styled-components. It uses Linaria’s core tech under the hood. I was very excited about this project, but progress appears to have stalled, and it remains unclear if this will see a large-scale public release.
- Next Yak
  
  — this library is also intended to be a drop-in replacement for styled-components, created by a large European e-commerce platform. It looks pretty great, but it’s exclusive to Next.js, and it hasn’t found a large user base.

Truthfully, none of these options really work for me, but I’m very picky with my CSS libraries. Panda CSS in particular seems to be fairly battle-tested, and may be a great option for you!

## Conclusion

This list can feel a bit overwhelming; it can be hard to decide what to pick!

This is also a bit of a tricky time specifically for React developers. It feels like we’re in limbo, where tools like styled-components have lost some of their allure, but nothing else has stepped in to fill that gap. I’m hoping that Pigment becomes the primary CSS-in-JS tool for this new era, but it’s too soon to say.

Tailwind is the obvious choice, if judging by popularity and compatibility, but it’s very polarizing. I’ve spent a few weeks trying to like it, and it just doesn’t work for me.

**All of this said, though, it doesn’t really matter as much as you’d think.** This course uses styled-components, but 90%+ of this course is focused on CSS principles that work the same way no matter which CSS tool or library you choose to use. In a few years, we'll probably all be using some fancy CSS tool that doesn't even exist yet, and I feel confident the skills you learn in this course will still help you every day.

If I had to make one recommendation, it's that you pick an option that is scoped by default — using Vanilla CSS or Sass is still a viable path, but it adds a lot of mental overhead and unnecessary challenge. It takes all the fun out of writing CSS. Beyond that, though, they're all good choices. The tool matters less than how you use it.

As I mentioned in the last video, though, it's worth getting comfortable with the basics of styled-components even if you have no intention of switching to it as your primary tool. It'll help you in this course, and give you ideas you can take back to your tool of choice.
