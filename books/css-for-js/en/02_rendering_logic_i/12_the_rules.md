# The Rules

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/12-rules-of-margin-collapse

To really understand margin collapse, we need to consider a lot of different circumstances. Let's go through them one by one, looking at how different situations lead to different results.

**This can be a lot to take in.** The very next lesson is a game testing you on these concepts; you may wish to bounce between the two. Go over a couple rules, try the game, rinse and repeat.

## Only vertical margins collapse

Here's the "canonical" margin-collapse example — multiple paragraphs in a row:

```html
<style>
  p {
    margin-top: 24px;
    margin-bottom: 24px;
  }
</style>

<p>Paragraph One</p>
<p>Paragraph Two</p>
```

Each paragraph has `24px` of vertical margin (`margin-top` and `margin-bottom`), and that margin collapses. The paragraphs will be 24px apart, not 48px apart.

*Hover over (or focus) this visualization.* This page is full of these *interactive illustrations* that show how margins do (or don't) overlap.

Paragraph Onemargin-bottom: 24px![](../../images/02_rendering_logic_i_12_01_stem.png)Paragraph Twomargin-top: 24px![](../../images/02_rendering_logic_i_12_02_stem.png)

When margin-collapse was added to the CSS specification, the language designers made a curious choice: horizontal margins (`margin-left` and `margin-right`) shouldn't collapse.

In the early days, CSS wasn't intended to be used for layouts. The people writing the spec were imagining headings and paragraphs, not columns and sidebars.

So that's our first rule: *only vertical margins collapse.*

FirstSecond

Here's a live-editable example. **Pop open the developer tools** and inspect the margins for yourself:

```html
<style>
  p {
    display: inline-block;
    margin-left: 24px;
    margin-right: 24px;
  }
</style>

<p>Paragraph 1</p>
<p>Paragraph 2</p>
```

> Writing modes
>
> CSS gives us the power to switch our writing modes, so that block-level elements stack horizontally instead of vertically. What effect do you think this would have on margin collapse?
>

>
> When block elements are stacked horizontally, this rule flips: now, horizontal margins collapse, but vertical margins don't.
>
> ```html
> <style>
>   html {
>     writing-mode: vertical-lr;
>   }
>
>   p {
>     display: block;
>     margin-inline-start: 24px;
>     margin-block-start: 24px;
>     margin-block-end: 24px;
>   }
> </style>
>
> <p>Paragraph 1</p>
> <p>Paragraph 2</p>
> ```
>
> So our first rule is a bit of a misnomer; it would be more accurate to say that only *block-direction margins collapse*.
>
> Vertical text on the web is relatively rare, even among websites written in Han-based languages that are historically written top-down.
>
> It's important to recognize that English is not the universal language of the web, but almost all web languages are written either from left-to-right, or right-to-left.

## Margins only collapse in Flow layout

The web has multiple layout modes, like positioned layout, flexbox layout, and grid layout.

Margin collapse is *unique to [Flow layout](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout)*. If you have children inside a `display: flex` parent, those children's margins will never collapse.

## Only adjacent elements collapse

It is somewhat common to use the `<br />` tag (a line-break) to increase space between block elements.

```html
<style>
  p {
    margin-top: 32px;
    margin-bottom: 32px;
  }
</style>

<p>Paragraph One</p>
<br />
<p>Paragraph Two</p>
```

Regrettably, this has an adverse effect on our margins:

Paragraph One<br>Paragraph Two

The `<br />` tag is invisible and empty, but *any* element between two others will block margins from collapsing. Elements generally need to be adjacent in the DOM for their margins to collapse.

## The bigger margin wins

What about when the margins are asymmetrical? Say, the top element wants 72px of space below, while the bottom element only needs 24px?

Paragraph Onemargin-bottom: 72px![](../../images/02_rendering_logic_i_12_03_stem.png)Paragraph Twomargin-top: 24px![](../../images/02_rendering_logic_i_12_04_stem.png)

The bigger number wins.

This one feels intuitive if you think of margin as "personal space". If one person needs 6 feet of personal space, and another requires 8 feet of personal space, the two people will keep 8 feet apart.

## Nesting doesn't prevent collapsing

Alright, here's where it starts to get weird. Consider the following code:

```html
<style>
  p {
    margin-top: 48px;
    margin-bottom: 48px;
  }
</style>

<div>
  <p>Paragraph One</p>
</div>
<p>Paragraph Two</p>
```

We're dropping our first paragraph into a containing `<div>`, but the margins will still collapse!

Paragraph One<div>Paragraph Two

It turns out that many of us have **a misconception about how margins work.**

Margin is meant to increase the distance between siblings. It is *not* meant to add some space between the top of an element and its parent; that's what padding is for.

Margin will always try and increase distance between siblings, **even if it means *transferring* margin to the parent element!** In this case, the effect is the same as if we had applied the margin to the parent `<div>`, not the child `<p>`.

“But that can't be!”, I can hear you saying. “I've used margin before to increase the distance between the parent and the first child!”

Margins only collapse when they're *touching*. Here are some examples of nested margins that don't collapse.

### Blocked by padding or border

You can think of padding/border as a sort of wall; if it sits between two margins, they can't collapse, because there's an obstruction in the way.

Paragraph Onepadding-bottom: 24px![](../../images/02_rendering_logic_i_12_05_stem.png)Paragraph Two

This visualization shows padding, but the same thing happens with border.

Even 1px of padding or border will cause margins not to collapse.

### Blocked by a gap

As we saw in [Height Algorithms](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height), a parent will "vacuum-seal" around a child. A 150px-tall single child will have a 150px-tall parent, with no pixels to spare on either side.

But what if we explicitly give our parent element a height? Well, that would create a gap underneath the child:

height: 300px![](../../images/02_rendering_logic_i_12_06_stem.png)

The empty space between the two margins stops them from collapsing, like a moat filled with hungry piranhas.

Note that this is on a *per-side basis*. In this example, the child's *top* margin could still collapse. But because there's some empty space below the child, its bottom margin will never collapse.

### Blocked by a scroll container

Later in this course, we'll learn how the `overflow` property can [create a scroll container](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow). If the parent element creates a scroll container, with a declaration like `overflow: auto` or `overflow: hidden`, it will disable margin collapse if the margins are on either side of the scroll container.

Here's the takeaway from these three scenarios: **Margins must be touching in order for them to collapse.**

## Margins can collapse in the same direction

So far, all the examples we've seen involve adjacent opposite margins: the bottom of one element overlaps with the top of the next element.

Surprisingly, margins can collapse even in the same direction.

Parentmargin-top: 72px![](../../images/02_rendering_logic_i_12_07_stem.png)Childmargin-top: 24px![](../../images/02_rendering_logic_i_12_08_stem.png)

Here's what this looks like in code:

```html
<style>
  .parent {
    margin-top: 72px;
  }

  .child {
    margin-top: 24px;
  }
</style>

<div class="parent">
  <p class="child">Paragraph One</p>
</div>
```

This is an extension of the previous rule. The child margin is getting “absorbed” into the parent margin. The two are combining, and are subject to the same rules of margin-collapse we've seen so far (eg. the biggest one wins).

This can lead to big surprises. For example, check out this common frustration:

```html
<style>
  .blue {
    background-color: lightblue;
  }
  .pink {
    background-color: lightpink;
  }

  p {
    margin-top: 32px;
  }
</style>

<section class="blue">
  <p>Paragraph One</p>
</section>
<section class="pink">
  <p>Paragraph Two</p>
</section>
```

In this scenario, you might expect the two sections to be touching, with the margin applied inside each container:

Paragraph One

Paragraph Two

This seems like a reasonable assumption, since the `<section>`s have no margin at all! The intention seems to be to increase the space within the top of each box, to give the paragraphs a bit of breathing room.

The trouble is that **0px margin is still a collapsible margin.** Each section has 0px top margin, and it gets combined with the 32px top margin on the paragraph. Since 32px is the larger of the two, it wins.

## More than two margins can collapse

Margin collapse isn't limited to just two margins! In this example, 4 separate margins occupy the same space:

It's hard to see what's going on, but this is essentially a combination of the previous rules:

- Siblings can combine adjacent margins (if the first element has margin-bottom, and the second one has margin-top)
- A parent and child can combine margins in the same direction

Each sibling has a child that contributes a same-direction margin.

Here it is, in code. Use the devtools to view each margin in isolation:

```html
<style>
  header {
    margin-bottom: 10px;
  }

  header h1 {
    margin-bottom: 20px;
  }

  section {
    margin-top: 30px;
  }

  section p {
    margin-top: 40px;
  }
</style>

<header>
  <h1>My Project</h1>
</header>
<section>
  <p>Hello World</p>
</section>
```

The space between our `<header>` and `<section>` has 4 separate margins competing to occupy that space!

- The
  
  header
  
  wants space below itself
- The
  
  h1
  
  in the
  
  header
  
  has bottom margin, which collapses with its parent
- The
  
  section
  
  below the
  
  header
  
  wants space above itself
- The
  
  p
  
  in the
  
  section
  
  has top margin, which collapses with its parent

Ultimately, the paragraph has the largest cumulative margin, so it wins, and 40px separates the `header` and `section`.

## Negative margins

Finally, we have one more factor to consider: negative margins.

As we saw when we [looked at Margins](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/07-margin), a negative margin will pull an element in the opposite direction. A sibling with a negative `margin-top` might overlap its neighbor:

margin-top: -40px![](../../images/02_rendering_logic_i_12_09_stem.png)

How do negative margins collapse? Well, it's actually quite similar to positive ones! The negative margins will share a space, and the size of that space is determined by the most significant negative margin. In this example, the elements overlap by 75px, since the more-negative margin (-75px) was more significant than the other (-25px).

margin-bottom: -75px![](../../images/02_rendering_logic_i_12_10_stem.png)margin-top: -25px![](../../images/02_rendering_logic_i_12_11_stem.png)

What about when negative and positive margins are mixed? In this case, the numbers are *added together*. In this example, the -25px negative margin and the 25px positive margin cancel each other out and have no effect, since -25px + 25px is 0.

margin-bottom: -25px![](../../images/02_rendering_logic_i_12_12_stem.png)margin-top: 25px![](../../images/02_rendering_logic_i_12_13_stem.png)

No Margins

Margins

Why would we want to apply margins that have no effect?! Well, sometimes you don't control one of the two margins. Maybe it comes from a legacy style, or it's tightly ensconced in a component. By applying an inverse negative margin to the parent, you can "cancel out" a margin.

Of course, this is not ideal. Better to remove unwanted margins than to add even more margins! But this hacky fix can be a lifesaver in certain situations.

## Multiple positive and negative margins

We've gotten pretty deep into the weeds here, and we have one more thing to look at. It's the "final boss" of this topic, the culmination of all the rules we've seen so far.

What if we have multiple margins competing for the same space, and some are negative?

If there are more than 2 margins involved, the algorithm looks like this:

- All of the positive margins collapse together (eg. 10px and 50px collapse into a single 50px margin).
- All of the negative margins collapse together (eg. -20px and -30px collapse into a single -30px margin).
- Add those two numbers together (50px + -30px = 20px).

Here's an example in code. Poke around in the devtools to see how it all works out:

```html
<style>
  header {
    margin-bottom: -20px;
  }

  header h1 {
    margin-bottom: 10px;
  }

  section {
    margin-top: -10px;
  }

  section p {
    margin-top: 30px;
  }
</style>

<header>
  <h1>My Project</h1>
</header>
<section>
  <p>Hello World</p>
</section>
```

In this example, our most significant positive margin is 30px. Our most significant negative margin is -20px. Therefore, we wind up with 10px of realized margin, since we add the positive and negative values together.

(No 3D illustration for this one — honestly, it was too busy and chaotic-looking to offer much clarity 😅)

You can probably understand now why margin collapse has such a dastardly reputation! This stuff is tricky, and that's no joke.

As mentioned, the next lesson features a game that will let you test your collapse knowledge. Don't be afraid to pop back to this lesson for a refresher after you play; it might take a few tries before everything clicks.
