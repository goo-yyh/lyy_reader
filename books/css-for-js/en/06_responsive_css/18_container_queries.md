# Container Queries

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18-container-queries

In this module, our main tool for implementing responsive design has been the media query. Media queries let us conditionally apply some CSS based on current global values, things like the viewport width, or the user’s motion preferences.

Sometimes, though, we don’t want our layout to change based on the *viewport’s* size, we want it to change based on the *element’s* size.

The fluid design stuff we learned about in the previous lesson can sometimes help in these situations, but they’re much more limited than media queries. An obvious gap in CSS has been the ability to provide a chunk of CSS that will be applied if an element is above or below a certain size.

**Well, this capability has finally arrived.** Container queries are like media queries, but instead of measuring the viewport, they measure an element’s container. This feature has been supported in all major browsers since 2022. Our prayers have been answered!

Here’s what the syntax looks like:

```css
@container (min-width: 40rem) {
  .some-elem {
    font-size: 1.5rem;
  }
}
```

In this code snippet, the CSS will be applied if `.some-elem`’s container is 40rem or larger. Pretty cool, right??

Unlike media queries, however, there are some “gotchas” to be aware of with container queries. They’re more complicated than you might expect, at first glance.

I’ve been using container queries for a few months now, and they really are quite lovely once you have the right mental model. In this lesson, we’ll unpack all of this stuff so that you can start using them in your work!

> Unsupported browser detected
>
> It appears that you’re using a browser that does not support container queries. As a result, the demos on this page won’t work.
>
> You’ll probably still be able to make sense of this article, but for the best experience, I suggest updating or switching to a [supported browser](https://caniuse.com/css-container-queries).

## A practical use case

Suppose we have a `ProfileCard` component, to display critical info about a user’s profile:

![](../../images/06_responsive_css_18_01_005.png)

Anthony Harris@theboxmodel

- San Francisco, US
- Staff UI/UX Designer
- Feb 11, 2012
- 2055 Posts

Follow

Message

![](../../images/06_responsive_css_18_02_012.png)

Dr. Kai Bechstein@pianofingers

- Berlin, DE
- Physician
- May 22, 2015
- 595 Posts

Follow

Message

![](../../images/06_responsive_css_18_03_013.png)

Faajal Singh@faajal31

- Vancouver, CA
- Principal Engineer
- May 18, 2013
- 2268 Posts

Follow

Message

In this particular circumstance, each `ProfileCard` is pretty narrow, and so the information stacks vertically in 1 tall column.

In other circumstances, though, we might have a bit more breathing room. Wouldn’t it be cool if our ProfileCard could automatically shift between layouts, depending on the available space?

Maybe something like this:

![](../../images/06_responsive_css_18_04_007.png)

William Gomez@William49

- Cairo, EG
- Sales Manager
- Oct 16, 2021
- 261 Posts

Follow

Message

In *some* cases, we can use media queries for this, if our `ProfileCard` scales with the size of the viewport… But this won’t always be the case.

For example, maybe we’re arranging these cards in a flex grid like this:

Number of Profiles

![](../../images/06_responsive_css_18_05_003.png)

Abdul Wilson@Abdul91

- Istanbul, TR
- Freelancer
- Jun 5, 2023
- 407 Posts

Follow

Message

![](../../images/06_responsive_css_18_06_007.png)

Jean González@Jean42

- Hong Kong, HK
- VP of Engineering
- Jun 17, 2022
- 1657 Posts

Follow

Message

![](../../images/06_responsive_css_18_07_008.png)

Rosa Ahmed@Rosa81

- Sydney, AU
- Tattoo Artist
- Jan 11, 2013
- 1766 Posts

Follow

Message

![Grid of 5 cards. The first row has 3 cards, and each card uses the narrow layout. The second row only has 2 cards, and so each card in that row uses the wide layout.](../../images/06_responsive_css_18_08_grid_of_5_cards_the_first_row_has_3_cards_and_each_card_uses_the_narrow_layout_the_second_row_only_has_2_cards_and_so_each_card_in_that_row_uses_the_wide_layout.png)

With dynamic layouts like this, each `ProfileCard` will use whichever layout makes the most sense given the amount of space available. It has nothing to do with the size of the viewport!

Clearly, media queries aren’t the right tool for this job. Instead, we can use *container queries* to solve this problem. Here’s what it looks like:

```css
.child-wrapper {
  container-type: inline-size;
}

.child {
  /* Narrow layout stuff here */
}

@container (min-width: 15rem) {
  .child {
    /* Wide layout stuff here */
  }
}
```

We define our narrow layout styles inside the `.child` block, and then we override those styles if the container is `15rem` or larger.

**But wait, what’s the deal with `.child-wrapper`?** What is that `container-type` property doing??

Well, this is where things get a bit tricky. In order to use a container query, we first need to explicitly define its container. This can have some unintended consequences.

**It’s worth spending a few minutes digging into this.** Understanding this core mechanism will save us *hours* of frustration down the line. Let’s talk about the “impossible problem” with container queries.

## Solving an impossible problem

For something like 20 years now, ever since “responsive design” became a thing, developers have been asking for container queries. So why are we only being introduced now??

Well, for something like 20 years, the CSS Working Group has been saying the same thing: *It’s impossible to implement container queries. It can’t be done.*

**This’ll be much easier to understand with an example.** Consider this scenario:

```html
<style>
  p {
    width: fit-content;
    outline-style: solid;
  }
</style>
<p>
  <strong>Hello World!</strong>
</p>
```

If you’re not familiar with the `fit-content` keyword, it’s a dynamic value that grows/shrinks based on the element’s content. If you add/remove some words to the paragraph, you’ll notice the paragraph change size:

Num of Characters

5.9rem

Hello world!

Now, let’s suppose we want to bump up the `font-size` of that bold text, depending on the size of its container. We can imagine doing something like this:

```css
p {
  width: fit-content;
}

@container (max-width: 10rem) {
  p strong {
    font-size: 3rem;
  }
}
```

This seems to make sense… When our parent `<p>` tag is 10rem or smaller, we apply `font-size: 3rem` to the `<strong>` tag within.

**But let’s really think about this.** When we change an element’s `font-size`, it doesn’t just affect the height of the characters. It also affects the element’s *width*:

font-size

6rem

Hello World!

When our container is 10rem or smaller, we apply styles that cause the container to grow *beyond* 10rem. The CSS that we apply conditionally causes the condition to no longer be met!

**This next demo shows what would happen if this sort of thing were allowed.** Reduce the number of characters until the container is less than 10rem, and notice what happens:

> Flickering warning
>
> Interacting with this demo will cause the UI to flicker. The rate of flickering is roughly 2x per second (so, relatively slow).

Num of Characters

32.1rem

Hello world!

This is a sentence that includes several different words.

This is mindbending stuff, and it took me a minute to really understand the problem here.

When our `<section>` is less than 10rem wide, our condition is met, and so we apply some CSS, bumping up the font size. But this causes our `<p>` tag to expand, which causes the parent `<section>` to grow beyond the `10rem` threshold! The CSS we write *inside* a container query can affect the container itself, leading to these infinite loops of flickering UI.

This is the core problem that the CSS Working Group said was unsolveable. This is why we haven’t had container queries until now.

We don’t run into this problem with *media* queries because their conditions are based on immutable global states. CSS does not give us the power to change things like the width of the viewport or the user’s motion preferences. So there’s no way for us to invalidate a media query from within it.

I’m using the `fit-content` keyword to demonstrate the issue here, but the problem is much more broad than this one niche property. Lots of things in CSS work this way, with parents dynamically responding to their children.

The solution to this unsolveable problem appeared suddenly, with the introduction of a completely unrelated API.

### The Containment API

The *Containment* API, released a few years ago, allows us to specify that certain slices of the DOM are self-contained, and won’t leak out and affect other parts of the DOM.

I don’t want to go on too much of a tangent here, but here’s a quick demonstration that shows how this API works:

Image width

contain

none (default)

size

![an axolotl in an aquarium](../../images/06_responsive_css_18_09_an_axolotl_in_an_aquarium.png)

The axolotl is a ridiculous aquatic salamander. It’s absolutely adorable and looks like a Pokémon. It is one of my favourite animals.

By default, our red box will grow and shrink to contain its children. This is exactly the sort of dynamic behaviour that causes problems for container queries.

**By setting `contain: size` on the parent, we sever this connection.** As a result, the height of the container no longer depends on its content. If we don’t specify an explicit `height`, the container will collapse down to 0px (plus padding).

The Containment API was designed with performance optimizations in mind. CSS is a very dynamic language, and this means the browser often has to do *a lot* of work when things change. For example: when we tweak the height of the axolotl image, it affects not only the elements within that demo, but *everything that follows in this article*. Paragraphs like this one gets shifted up and down on every size change, causing a layout recalculation and a repaint.

And so, if we *know* that an element is self-contained and won’t affect anything else, we can use the `contain` property to let the browser know that it can skip certain calculations. A helpful analogy for React devs: it’s a bit like `React.memo()`. We can use `contain` to opt out of recalculations that we know are unnecessary.

Now, truthfully, I haven’t found myself using `contain` on a regular basis. Modern browsers are already heavily optimized and will skip calculations that are obviously unnecessary. I get the impression that `contain` is mostly intended for edge-cases, or for situations where every last drop of performance is critical.

**But this API has provided the final foundational piece for container queries!** This is how we solve the impossible problem. This API gives us the ability to “short-circuit” the infinite loop by specifying that a parent *shouldn’t* respond dynamically to its content.

> More information on containment
>
> We’re really only scratching the surface of the Containment API here. If you’d like to go deeper, I recommend checking out this article from Rachel Andrew: [Helping Browsers Optimize With The CSS Contain Property](https://www.smashingmagazine.com/2019/12/browsers-containment-css-contain-property/).
>
> Honestly, I don’t think most front-end developers *need* to use this API, but if you are curious about it, this is the best introductory resource I’ve found.

## Our first container query

With all of that context in mind, let’s write a “hello world” container query:

```html
<style>
  section {
    container-type: size;
  }

  @container (max-width: 12rem) {
    p {
      font-weight: bold;
      color: red;
    }
  }
</style>

<section>
  <p>
    This text becomes bold and red in small containers.
  </p>
</section>
```

First, we declare that the `<section>` element is a container. This will allow any of its descendants to use it as a measuring stick, to apply CSS when certain conditions are met.

Next, we create a container query, selecting the `<p>` within our container and tweaking its cosmetic styles when the container is 12rem wide or less. When that condition is met, the CSS within that block will be applied, and the text will become bold and red.

If you’re viewing this on a device with a large screen, you can see this for yourself: resize the **Result** pane by clicking and dragging the divider, or focusing it and using the left/right arrow keys.

**There’s a problem with this implementation, though.** It becomes apparent when we give our container some cosmetic styles:

```html
<style>
  section {
    container-type: size;
    background-color: peachpuff;
    border: 2px solid;
    padding: 8px;
  }
</style>

<section>
  <p>
    Uh oh! Something funky is happening here.
    For some reason, this paragraph of text
    is overflowing.
  </p>
</section>
```

Like we saw with the axolotl example, the parent element is no longer responding dynamically to its children. Instead of growing to fit the paragraphs within, it collapses down to nothing; the only reason we can see the background color at all is because this element happens to have some padding!

When we set `container-type: size`, we tell the browser that this element’s layout doesn’t depend on its children. This prevents the infinite loop we saw earlier, but it also breaks one of our core assumptions about how CSS works!

As we learned back in Module 1, [width and height work differently on the web](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height):

- When it comes to width, elements tend to expand, filling the space provided by the
  
  parent.
- When it comes to height, elements tend to shrinkwrap around their
  
  children.

Consider an empty `<div>` with no CSS applied to it. It will be 0px tall, **but it won’t be 0px wide.** It’ll grow to fill the entire horizontal space, regardless of whether it has any content or not.

When we set `container-type: size`, we’re effectively telling the browser to ignore the element’s content when determining its size; it’s as if everything inside had set `position: absolute`, taking it out of flow. And so, the element collapses down to 0px tall (plus whatever padding/border is set).

Fortunately, there’s another value we can use for the `container-type` property, `inline-size`:

```html
<style>
  section {
    container-type: inline-size;
    background-color: peachpuff;
    border: 2px solid;
  }

  @container (max-width: 12rem) {
    p {
      font-weight: bold;
      color: red;
    }
  }
</style>

<section>
  <p>
    Yay, it works! The parent’s height will
    change dynamically to accommodate its
    content, and the container query still
    fires when the container is resized!
  </p>
</section>
```

The term `inline-size` here refers to the *inline dimension,* which is typically width. They named it `inline-size` instead of `width` as part of the move towards [logical properties](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/03-cardinality#logical-properties), using abstract terms for left/right and width/height to account for different languages and writing modes.

Essentially what we’re saying here is that the *width* of the element does not depend on its content. As a result, it can be used as a measuring stick by its descendants. The element’s *height*, by contrast, retains its default behaviour of growing/shrinking based on its content.

**The golden rule with container queries is that we can’t change what we measure.** `container-type: inline-size` lets us use `min-width`/`max-width` conditions in our container queries, but not `min-height`/`max-height`.

(Credit to [Miriam Suzanne](https://www.miriamsuzanne.com/) for coining this golden rule. Miriam is also the person who solved the impossible problem with container queries, and the main reason we have them today. She’s the best.)
