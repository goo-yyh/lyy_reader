# Scroll Containers

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14.1-scroll-containers

In CSS, there are certain “hidden mechanisms”, devices and concepts that exist within the language, but are totally invisible to most developers. If we want to *truly* understand how CSS works, we have to learn about these mechanisms.

One such mechanism is the *scroll container*.

Let's suppose we're trying to do something like this:

![Two decorative circles are cropped at the right edge of the container](../../images/03_rendering_logic_ii_12_01_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

Notice that the circles are cropped horizontally, but allowed to spill out vertically.

How should we solve this? Well, maybe we can take advantage of `overflow-x`, to hide overflow along the X axis? Maybe something like this?

```css
.wrapper {
  /* Hide overflow in the X axis: */
  overflow-x: hidden;
  /* ...but allow it in the Y axis: */
  overflow-y: visible;
}
```

Unfortunately, this doesn't work:

```html
<style>
  .wrapper {
    overflow-x: hidden;
    overflow-y: scroll;
    background: pink;
  }
</style>

<div class="wrapper">
  <div class="flourish one"></div>
  <div class="flourish two"></div>
</div>
```

Hm, it's as if we set `overflow-y: scroll`. What's going on here?

**To understand what's going on here, we need to learn about *scroll containers***

I like to think of scroll containers like the *TARDIS* from the British sci-fi show *Dr. Who*: It's a regular-sized telephone box from the outside, but a large spaceship inside, somehow defying physics.

When we set the `overflow` property to `scroll`, `hidden`, or `auto`, we create one of these magical "bigger inside than outside" spaceships.

For example, this `.wrapper` element is a 150px-tall box, and yet it somehow contains a much larger image, as if it was a portal to some alternative dimension:

```html
<style>
  .wrapper {
    height: 150px;
    overflow-y: auto;
  }
  .photo {
    display: block;
    width: 100%;
  }
</style>

<div class="wrapper">
  <img
    class="photo"
    alt="artistic shot of a building"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
  />
</div>
```

**And here's the problem:** when a container becomes a scroll container, it manages overflow in *both directions*. The moment we set `overflow-x` *or* `overflow-y`, it becomes a portal to an alternative dimension, and all children/descendants will be affected.

When a child is placed in a scroll container, it *guarantees* that the child will never spill outside of it. It's on the other side of the portal! Either a child *is* or *isn't* in a scroll container. We can't mix and match for vertical/horizontal.

**Critically, this is true regardless of whether we set `scroll`, `auto`, or `hidden`.** All 3 values have the same effect: it creates a scroll container.

But wait… Why would `hidden` create a scroll container? It makes sense that `scroll` and `auto` would create a scroll container, but we can't scroll within an `overflow: hidden` element!

**Here's the trick:** `overflow: hidden` is identical to `overflow: scroll`, *but with the scrollbars removed.*

I'm not sure why it was implemented this way, but an element with `overflow: hidden` is literally a scroll container with the default scroll mechanisms disabled.

I can prove it. Try to tab through the links within this scroll container:

```html
<style>
  .wrapper {
    height: 100px;
    background: pink;
    overflow: hidden;
  }
</style>

<div class="wrapper">
  <ol>
    <li><a href="/">Link one</a></li>
    <li><a href="/">Link two</a></li>
    <li><a href="/">Link three</a></li>
    <li><a href="/">Link four</a></li>
    <li><a href="/">Link five</a></li>
    <li><a href="/">Link six</a></li>
  </ol>
</div>
```

As you tab through the links, the container should automatically scroll:

There may not be any visible scrollbars, but it's definitely still a scroll container. We can force it to scroll by tabbing through interactive elements. A crafty user might even write some JS that can programmatically scroll this container!

So, to summarize:

- When we use
  
  overflow: scroll
  
  ,
  
  overflow: auto
  
  , or
  
  overflow: hidden
  
  , we create a scroll container. This is true whether we set the property on the X axis, the Y axis, or both.
- A scroll container is like a portal to a pocket dimension. When an element is contained by a scroll container, it's guaranteed to be stuck inside. It will never overflow beyond the 4 corners of the scroll container.
- Setting
  
  overflow: hidden
  
  creates a scroll container and then hides the scrollbars. It follows all the same rules as
  
  overflow: scroll
  
  .

But, don't give up hope! Modern CSS has provided a **shiny new way** to solve this problem.

## Overflow: clip

Over the past few months, a new `overflow` value has been landing in browsers:

```css
.box {
  overflow: clip;
}
```

`overflow: clip` works quite a bit like `overflow: hidden`, *but it doesn't create a scroll container*. Essentially, it acts the way most developers think `overflow: hidden` *should* work. It trims off any overflow, in one or both directions.

**We can solve our problem using this property:**

```html
<style>
  .wrapper {
    overflow-x: clip;
    background: pink;
  }
</style>

<div class="wrapper">
  <div class="flourish one"></div>
  <div class="flourish two"></div>
</div>
```

If you're using a supported browser, you should see this:

![Two decorative circles are cropped at the right edge of the container](../../images/03_rendering_logic_ii_12_02_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

Pretty cool, right??

With `overflow: clip`, no scroll container is created. Any content that spills outside the bounds of this containing block is made invisible.

In terms of browser support, `overflow: clip` [is supported in all major browsers](https://caniuse.com/mdn-css_properties_overflow_clip), and has been since late 2022. As I write this in November 2024, support has reached 93.4%. For cosmetic effects like this, I think that’s a perfectly acceptable level of support, but in other situations, you may wish to wait a bit longer before switching to `overflow: clip`.

**Can we solve this problem without `overflow: clip`?** We can indeed! In the next section, I'll share the workaround I've been using for years.

> A blessing and a curse
>
> `overflow: clip` is a wonderful addition to the CSS language, but there are some significant tradeoffs worth considering.
>
> For example, let's update our list of links to use `clip`:
>
> ```html
> <style>
>   .wrapper {
>     height: 100px;
>     background: pink;
>   }
> </style>
>
> <div class="wrapper">
>   <ol>
>     <li><a href="/">Link one</a></li>
>     <li><a href="/">Link two</a></li>
>     <li><a href="/">Link three</a></li>
>     <li><a href="/">Link four</a></li>
>     <li><a href="/">Link five</a></li>
>     <li><a href="/">Link six</a></li>
>   </ol>
> </div>
> ```
>
> Because no scroll container is created, the final couple of links won't be made visible upon focus. As we tab through the list, the focus indicator becomes invisible, and we have no idea what we're selecting.
>
> `overflow: hidden` has built-in guardrails: interactive elements like links, buttons, and form inputs will be made visible if they're focused, but we lose these guardrails with `overflow: clip`. The onus is on us to test across different devices and screen sizes, to make sure we aren't accidentally building something unusable!

> Going forward in the course
>
> When I originally created this course, `overflow: clip` didn’t yet have very good browser support. As a result, there may be situations in future lessons where I use `overflow: hidden` instead of `overflow: clip`.
>
> This shouldn’t be interpreted as an intentional choice, but rather a choice made before `overflow: clip` was an option.

## Workaround

So, let's suppose we don't want to use `overflow: clip`, because we want something that will work for 100% of users.

Here's how I'd solve it:

```html
<style>
  html, body {
    height: 100%;
  }
  .outer-wrapper {
    overflow-x: hidden;
    /*
      Adding a border so you can see the
      size/shape of this container:
    */
    border: 2px dashed silver;
  }
  .wrapper {
    background: pink;
  }
</style>

<div class="outer-wrapper">
  <div class="wrapper">
    <div class="flourish one"></div>
    <div class="flourish two"></div>
  </div>
  <p>Hello world</p>
</div>
```

**Here's how this works:** I've created a new parent, `.outer-wrapper`, indicated by the dashed silver border. *This* element is going to be the one that hides overflow. And it's going to wrap over *everything else* on the page as well.

Our pink box, `.wrapper`, is no longer trying to hide the overflow. It no longer creates a scroll container.

Now, you might be thinking: **won't this still add a vertical scrollbar when the container fills up?** What if I have a bunch of stuff inside?

Well, let's try it:

```html
<style>
  html, body {
    height: 100%;
  }
  .outer-wrapper {
    overflow-x: hidden;
    min-height: 100%;
    /*
      Adding a border so you can see the
      size/shape of this container:
    */
    border: 2px dashed silver;
  }
  .wrapper {
    background: pink;
  }
</style>

<div class="outer-wrapper">
  <div class="wrapper">
    <div class="flourish one"></div>
    <div class="flourish two"></div>
  </div>
  <h2>
    What is Lorem Ipsum?
  </h2>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
  <h2>
    Where does it come from?
  </h2>
  <p>
    Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.
  </p>
  <p>
    The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.
  </p>
  <p>
    Source: https://www.lipsum.com/
  </p>
</div>
```

The trick here is that **scroll containers only scroll when there's overflow.** Because `.outer-wrapper` doesn't have a constrained height, the container is free to grow and shrink as much as it wants. As long as I don't explicitly set something like `height: 400px`, we won't get an awkward scrollbar.

In Module 1, we talked about how `width` and `height` are different; height looks [down the tree](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height) to calculate its height. And so our `.outer-wrapper` will keep growing as we put more stuff on it.

To put it another way: scroll containers only start to scroll when the *inner size* exceeds the *outer size*. As long as the outer size can keep on growing, that doesn't happen.
