# Positioned Layout

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14.3-positioned-layout

When we talk about managing overflow, we're generally thinking about "in-flow" children, either in Flow layout, or something like Flexbox / Grid.

How does overflow work with *positioned* layout, though? Will an absolutely-positioned child trigger a scrollbar if the parent has `overflow: auto`? What about fixed positioning?

In this lesson, we'll put these ideas under the microscope.

## Overflow and containing blocks

Earlier in this module, we learned about [containing blocks](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/04-containing-blocks). Every element is contained by a block. Most of the time, it's the parent, but absolutely-positioned elements ignore their parents unless they, too, use positioned layout.

This dynamic plays a role when it comes to overflow!

Take a look at the following playground, and see if you can figure out why the pink box is peeking outside its parent, despite the `overflow: hidden`:

```html
<style>
  .wrapper {
    overflow: hidden;
    width: 150px;
    height: 150px;
    border: 3px solid;
  }
  .box {
    position: absolute;
    top: 24px;
    left: 24px;
    background: deeppink;
    width: 150px;
    height: 200px;
  }
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

`.box` is *not* being contained by `wrapper`. As a result, it ignores the `overflow: hidden` set on that parent.

We can fix this by adding `position: relative` to the parent:

```html
<style>
.wrapper {
  /* The missing ingredient: */
  position: relative;
  
  overflow: hidden;
  width: 150px;
  height: 150px;
  border: 3px solid;
}
.box {
  position: absolute;
  top: 24px;
  left: 24px;
  background: deeppink;
  width: 150px;
  height: 200px;
}
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

Absolutely-positioned elements act just like static-positioned elements when it comes to overflow. If the parent sets `overflow: auto`, *as long as that parent is the containing block*, it will allow that child to be scrolled into view:

```html
<style>
.wrapper {
  position: relative;
  overflow: auto;
  width: 150px;
  height: 150px;
  border: 3px solid;
}
.box {
  position: absolute;
  top: 200px;
  left: 24px;
  background: deeppink;
  width: 150px;
  height: 200px;
}
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

This is pretty surprising! In general, absolute positioning is ignored by standard layout algorithms, and yet `overflow: auto` treats it just like any other element!

It's important to realize this so that you don't get caught off guard by this peculiar behaviour.

> Using this knowledge to our advantage
>
> Here's a common frustration: you have an element that creates a scroll container (eg. through `overflow: hidden`), but you want to let *some* items escape the scroll container. For example, maybe you want to add a tooltip to a scrollable list:
>
> In general, I recommend solving this problem using portals, as we saw [a few lessons back](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/10-portals). But we can also solve this problem by exploiting the way containing blocks work with scroll containers.
>

>
> Remember, absolutely-positioned elements will be anchored to their containing block. If their containing block sits *above* the scroll container, the element will be free to spill beyond.
>
> Here's the sort of structure that could work:
>
> ```html
> <style>
>   .containing-block {
>     position: relative;
>   }
>
>   .scroll-container {
>     overflow: auto;
>   }
>
>   .tooltip {
>     position: absolute;
>     left: 200px;
>   }
> </style>
>
> <div class="containing-block">
>   <div class="scroll-container">
>     <ol>
>       <!-- Imagine a list here -->
>     </ol>
>     <div class="tooltip">
>       Boop
>     </div>
>   </div>
> </div>
> ```
>
> Now, we *will* need to use some JavaScript in order to position the tooltip in the correct spot. This goes beyond the scope of this course, but the strategy is explored in depth in this fantastic CSS Tricks article: [Popping Out Of Hidden Overflow](https://css-tricks.com/popping-hidden-overflow/).

## Fixed positioning

So, here's a question for you.

If we changed the pink box above from `absolute` to `fixed`, what would happen? Would the parent element remain scrollable?

Take a minute and think about it. Then, try it out, and see if it does what you expect:

```html
<style>
.wrapper {
  position: relative;
  overflow: auto;
}
.box {
  /* Change me to 'fixed': */
  position: absolute;
}
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

This result surprised me at first. Did it surprise you?

When we switch to `position: fixed`, the parent's scrollbars disappear, and the element pops into view, as if `overflow` was set to its default value, `visible`. Why is that?

In order for a child to "trigger" the overflow, it needs to be contained by it. Setting `position: relative` is enough to contain an absolute child, but *fixed* children are only ever contained by the “initial containing block”, a box that exists outside the DOM structure.

In other words: `.wrapper` will only add a scrollbar when one of its *contained* children spills out of its bounds. But regular ol' HTML elements can't contain fixed children.

Similarly, this also means that fixed-position elements are immune from being hidden with `overflow: hidden`:

```html
<style>
  .wrapper {
    position: relative;
    overflow: hidden;
    width: 150px;
    height: 150px;
    border: 3px solid;
  }
  .box {
    position: fixed;
    top: 200px;
    left: 40px;
    background: deeppink;
    width: 150px;
    height: 150px;
  }
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

This is true as long as elements with `position: fixed` are actually being positioned using fixed positioning. As we saw earlier, [certain CSS properties invalidate fixed positioning](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/13-fixed#incompatibility-with-certain-css-properties). So if we were to add `transform: translate(0px)` to `.wrapper`, the inner `.box` would disappear because of `overflow: hidden`, but that's really because the box is behaving like an absolutely-positioned element.
