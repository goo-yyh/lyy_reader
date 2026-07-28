# Layout Animations

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/03-layout-animations

Video Summary

> This is a must-watch video
>
> This video will be difficult to summarize, since it involves a lot of tinkering in the devtools and visual explanations. This summary is provided to help remind you what the video covered, not to serve as a replacement for the video.

In this video, we explore how to use layout animations to animate a green box that gets "maximized" by toggling on a `maximized` class:

```css
.wrapper {
  width: 180px;
  height: 180px;
  /* Cosmetic styles omitted for brevity */
}

.maximized {
  position: absolute;
  inset: 0;
  width: revert;
  height: revert;
}
```

By default, we switch immediately from one layout to another, producing a pretty jarring experience:

Unfortunately, there's no way to animate this sort of thing with CSS transitions. We're not sliding properties from one value to another, we're swapping out entire properties!

To solve this problem, we'll need to use a *layout animation*, Motion's killer feature.

First, we'll make the following change:

```jsx
import { motion } from 'motion/react';

function App() {
  const [isMaximized, setIsMaximized] = React.useState(false);

  return (
    <>
      <motion.div
        layout={true}
        className={`wrapper ${isMaximized ? 'maximized' : ''}`}
      />

      <button onClick={() => setIsMaximized(!isMaximized)}>
        Toggle
      </button>
    </>
  );
}
```

The `layout` prop tells Motion to magically animate any layout changes, and it does this using a modern, sophisticated take on the FLIP technique.

Understanding the FLIP technique is beyond the scope of this course, and you shouldn't need to understand it in order to use Motion, but if you're curious, I've shared some links under this video where you can learn more.

The “cliff notes” version is that we figure out the size/position of the original state, and then the size/position of the end state. We calculate the "delta" between them in terms of size and position, and then use a CSS `transform` to tween from the original state to the new state.

Like we saw in the previous lesson, we can customize the transition with the `transition` prop. I've applied my own custom spring:

```jsx
<motion.div
  layout={true}
  transition={SPRING}
  className={`wrapper ${isMaximized ? 'maximized' : ''}`}
/>

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};
```

**Layout animations have a steep learning curve.** It's not as simple as adding a `layout` prop and having everything work. If you try to use this in your own projects, you'll likely run into some weird quirks / things not working the way you'd expect.

Under the hood, Motion is *incredibly* complex, and sometimes, that complexity seeps out and becomes a problem we have to deal with.

The most common issue is when the animated element has content. For example, if we add the text "Hello world", we'll notice that it gets distorted:

The reason this happens is that CSS transforms work by sending the raw pixel data to the graphics card. For example, `transform: scale(2)` will stretch everything to double its original size. Essentially, you can think of it like a screenshot of the DOM, an image which is being stretched and warped.

Fortunately, there's a solution. We need to use a *nested* layout animation:

```jsx
<motion.div
  layout={true}
  transition={SPRING}
  className={`wrapper ${isMaximized ? 'maximized' : ''}`}
>
  <motion.p layout="position">
    Hello world
  </motion.p>
</motion.div>

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};
```

We wrap the text in a new `motion` component. I've chosen to use `motion.p` because it's the most semantically-appropriate, but this technique works with any DOM element.

We set `layout="position"`, because we only want to adjust the element's position, not its size. The `layout` property takes 3 values:

- "position"
  
  — animate the element's position using
  
  translate
  
  .
- "size"
  
  — animate the element's size using
  
  scale
  
  .
- true
  
  — animate both the position and size.

With that done, the text no longer distorts:

Interestingly, if we inspect the `<p>` during the transition, we see that the `scale` value *is* being manipulated:

This paragraph is within a parent `<motion.div>`, and that parent is being stretched with `scale()`. In order to avoid the text being distorted, we have to apply the *opposite* scale, cancelling out that transform.

Nested layout components are often necessary, to prevent distortion issues like this.

Now, let's suppose we want to center the text within the teal box. We can do this in the CSS with `text-align: center`.

This produces a funky effect:

The reason this happens is because Motion doesn't actually know anything about the position of individual characters. It only knows about the position of the `<p>` box. And this box changes size depending on the state:

![Screenshot of the devtools showing a paragraph that is 148px wide, inside a narrow green box](../../images/09_framer_motion_04_01_screenshot_of_the_devtools_showing_a_paragraph_that_is_148px_wide_inside_a_narro.png)

![Screenshot of the devtools showing a paragraph that is 516.8px wide, inside a wide green box](../../images/09_framer_motion_04_02_screenshot_of_the_devtools_showing_a_paragraph_that_is_516_8px_wide_inside_a_wid.png)

What we need to do is to shrink the `<p>` so that it wraps neatly around the characters. There are several ways to do this, but I prefer to use Flexbox on the parent:

```css
.wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
```

With this done, the paragraph shrinkwraps around the text:

![Screenshot of the devtools showing a paragraph that is 130px wide, inside a wide green box. The paragraph wraps neatly around the “Hello world” text.](../../images/09_framer_motion_04_03_screenshot_of_the_devtools_showing_a_paragraph_that_is_130px_wide_inside_a_wide.png)

When we test it out, things are *better*, but they're still a bit funky:

The problem here is that **transition settings aren't inherited.** The parent `<motion.div>` has our custom `SPRING` settings, but the child doesn't. And so they're both being animated according to different spring settings.

We can fix this by copying the `transition` prop to the child:

```jsx
<motion.div
  layout={true}
  transition={SPRING}
  className={`wrapper ${isMaximized ? 'maximized' : ''}`}
>
  <motion.p
    layout="position"
    transition={SPRING}
  >
    Hello world
  </motion.p>
</motion.div>

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};
```

With this done, our animation is *finally* complete. And it looks pretty slick:

Motion is incredibly cool, and it opens a lot of doors in terms of what's possible. At the same time, though, it's not an easy tool to use. The journey with layout animations involves a lot of speed bumps, and it can often be frustrating when the animation isn't doing what we want, and we don't know why.

There's a silver lining though: if it was *trivial* to do layout animations, everyone would do them. They'd become a standard part of the web, table stakes for a well-built product.

Because they're non-trivial, they're also rare. And because they're rare, they capture user attention. A well-implemented layout animation is a delightful surprise.

And so, even though it's not always smooth sailing, I absolutely think it's worth getting comfortable with Motion.

> Video skipped.

> A small clarification
>
> **Clarification:** In the video, I mentioned that Motion works using the “FLIP” technique. I recently learned that this isn't quite right; FLIP only deals with position, not size. Instead, it uses something called “layout projection”, which is a spiritual successor to FLIP. It's a very similar idea, but even more sophisticated.
>
> I have resources for all this stuff below, if you'd like to learn more!

Phew! We covered a lot of ground in that video 😅. Here are some of the key takeaways:

- We use the
  
  layout
  
  prop to enable layout animations for
  
  motion
  
  components.
- layout
  
  can be set to
  
  "position"
  
  ,
  
  "size"
  
  , or
  
  true
  
  (for both position and size).
- Layout animations use
  
  CSS transforms
  
  , which essentially treat the element as if it was an
  
  image
  
  . This can cause distortions, if the element contains text or other elements. We fix this by
  
  nesting
  
  motion components, to “cancel out” those transformations.
- Motion uses the bounding box for all elements. It doesn't know where the individual characters are within a paragraph. To avoid issues, we should “shrinkwrap” elements around their characters.
- Transition settings aren't inherited; be sure to copy the
  
  transition
  
  prop from the parent to the child, so that they both use the same spring parameters.

**Here's the playground from the video.** I strongly recommend spending a few minutes tinkering with it. See if you can start building an intuition for how it works:

```html
import React from 'react';
import { motion } from 'motion/react';

function App() {
  const [isMaximized, setIsMaximized] = React.useState(false);

  return (
    <>
      <motion.div
        layout={true}
        transition={SPRING}
        className={`wrapper ${isMaximized ? 'maximized' : ''}`}
      >
        <motion.p layout="position" transition={SPRING}>
          Hello world
        </motion.p>
      </motion.div>
      
      <button onClick={() => setIsMaximized(!isMaximized)}>
        Toggle
      </button>
    </>
  );
}

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};

export default App;
```

> Preview keeps refreshing!
>
> The playgrounds that use layout animations have had the “hot reloader” disabled. As a result, every change you make will cause a full page reload.
>
> I recognize that this is pretty annoying, but unfortunately, it's necessary. Layout animations often break when swapping out code, and it can lead to *super* confusing situations where the code is correct but the animation doesn't seem to work.

> Additional resources
>
> If you'd like to learn more about how on earth Motion works its magic, I have several resources you can check out:
>
> - Inside Motion's Layout Animations
>
>   , a talk by Matt Perry (creator of Motion).
> - FLIP Your Animations
>
>   , the original blog post on these techniques by its creator, Paul Lewis.
> - “Saving the Web, 16 Milliseconds at a Time”
>
>   , a talk I gave a couple of years ago on animation performance. It should help you understand why Motion uses transforms rather than more-sensible properties like width/height.
>
> To be clear, you don't need to understand this stuff in order to use Motion effectively! These resources are provided as an optional deep dive, for those curious about how this stuff works.

> View Transition API?
>
> Recently, a team of wonderful people at Google has been working on something called the *View Transition API*.
>
> This API allows us to implement native-style transitions between routes, and also potentially between states. In theory, it can do many of the same things that Motion can do!
>
> This is a very exciting API, but I don’t really consider it a replacement for Motion. View Transitions don’t support interrupts; if the layout changes as the element is transitioning, it instantly teleports to the final position and animates from there, which is super jarring. Motion handles that same situation much more gracefully.
>
> It’s also worth considering browser support. As I write this in mid-2025, View Transitions are sitting at [87% support](https://caniuse.com/?search=View%20Transition%20API). They recently landed in Safari, but they’re still missing from Firefox.
>
> So, I’d consider View Transitions a complementary tool, not a replacement!
