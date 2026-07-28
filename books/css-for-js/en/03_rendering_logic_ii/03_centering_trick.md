# Centering Trick

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/03-centering-trick

So we've seen how we can position an element by specifying a distance from the edge, like this:

```css
.box {
  /* Distance from the top edge: */
  top: 0px;
  /* Distance from the left edge: */
  left: 50px;
}
```

Absolutely-positioned elements have another trick up their sleeve; we can use these properties to center the element!

> Video skipped.

Here's the playground from the video:

```html
<style>
  .box {
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
    width: 100px;
    height: 100px;
    margin: auto;
    background: deeppink;
  }
</style>

<div class="box"></div>
```

There are 4 important ingredients for this trick to work:

- absolute positioning (
  
  position: absolute
  
  )
- Equal distances from each edge (ideally
  
  0px
  
  )
- A fixed size (defined
  
  width
  
  and
  
  height
  
  properties)
- Hungry margins (
  
  margin: auto
  
  )

> Still relevant?
>
> Given the rise of modern layout algorithms (Flexbox and Grid), you might wonder if this trick is still worth using.
>
> In fact, I still use this trick a ton! It's especially useful for prominent bits of UI, things like modals or drawers or dialog boxes.

## The “inset” property

As we saw, the centering trick requires setting all 4 edge properties to the same value:

```css
.box {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
```

This feels very tedious, and modern CSS has given us a more terse way to accomplish this:

```css
.box {
  inset: 0;
}
```

The `inset` property will set all 4 edge properties (`top`, `left`, `right`, and `bottom`) to the provided value.

It's useful for this centering trick, but also when we want an element to be “inset” within its parent:

```html
<style>
  .box {
    position: absolute;
    inset: 25px;
    background: deeppink;
  }
</style>

<div class="box"></div>
```

This is equivalent to:

```css
.box {
  position: absolute;
  top: 25px;
  left: 25px;
  right: 25px;
  bottom: 25px;
  background: deeppink;
}
```

This property is supported in all modern browsers — caniuse says that it's available for [92.6% of users](https://caniuse.com/mdn-css_properties_inset). If you need to support Internet Explorer, you should keep using the `top`/`left`/`right`/`bottom` combo.

In the lessons ahead, I'll keep using `top`/`left`/`right`/`bottom` instead of `inset`, but this is only because I hadn't gotten accustomed to using `inset` when I originally created these lessons. Going forward, I use `inset` regularly, and I suggest you do as well!
