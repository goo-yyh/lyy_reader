# Border

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/06-border

Border is a bit of an odd duck in the trinity of padding/border/margin—unlike the other two, it has a visual/cosmetic component.

There are three styles specific to border:

- Border width (eg.
  
  3px
  
  ,
  
  1em
  
  )
- Border style (eg.
  
  solid
  
  ,
  
  dotted
  
  )
- Border color (eg.
  
  hotpink
  
  ,
  
  black
  
  )

They can be combined into a shorthand:

```css
.box {
  border: 3px solid hotpink;
}
```

The only required field is `border-style`. Without it, no border will be shown!

```css
.not-good {
  /* 🙅‍♀️ Won't work – needs a style! */
  border: 2px pink;
}

.good {
  /* 🙆‍♀️ Will produce a black, 3px-thick border */
  border: solid;
}
```

As with padding, you can overwrite broad properties with specific ones. This is useful for creating several "variants" of an element.

```html
<style>
  .box {
    width: 50px;
    height: 50px;
    border: 10px solid black;
  }

  .box.one {
    border-color: deeppink;
  }
  .box.two {
    border-color: gold;
  }
  .box.three {
    border-color: turquoise;
  }
</style>

<div class="box one"></div>
<div class="box two"></div>
<div class="box three"></div>
```

We've specified a black border on the `.box` class, but each box variant overwrites it with a custom color.

(Oh, and if you're wondering why the selector is `.box.one` instead of `.one`, it's because I like the way it reads, semantically! The `.box` prefix isn't necessary, but it makes the intent a bit clearer.)

**Here's a fun fact:** If we *don't* specify a border color, it'll default to using the element's text color! Check it out:

```html
<style>
  .box {
    /* No border color specified: */
    border: 4px solid;
  }
  .box.one {
    /* Specify the *text* color: */
    color: hotpink;
  }
  
  .box.two {
    color: slateblue;
  }
</style>

<div class="box one">One</div>
<div class="box two">Two</div>
<div class="box three">Three</div>
```

If you want to specify this behaviour explicitly, it can be done with the special `currentColor` keyword.

`currentColor` is always a reference to the element's derived text color (whether set explicitly or inherited), and it can be used anywhere a color might be used:

```css
.box {
  color: hotpink;
  border: 1px solid currentColor;
  box-shadow: 2px 2px 2px currentColor;
}
```

## Border radius

The CSSWG? has published a [list of mistakes](https://wiki.csswg.org/ideas/mistakes) they've made with the CSS language. One of these mistakes is listed:

> border-radius should have been corner-radius.

It's not hard to understand the rationale; the `border-radius` property rounds an element even if it has no border!

Like `padding`, `border-radius` accepts discrete values for each direction. Unlike `padding`, it's focused on specific *corners*, not specific sides. Here are some examples:

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-radius: 25px;
  }
</style>

<div class="box"></div>
```

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-radius: 10px 10px 40px 40px;
  }
</style>

<div class="box"></div>
```

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-top-left-radius: 8px;
    border-top-right-radius: 16px;
    border-bottom-right-radius: 32px;
    border-bottom-left-radius: 64px;
  }
</style>

<div class="box"></div>
```

You can also use percentages; 50% will turn your shape into a circle or oval, since each corner's radius is 50% of the total width/height:

```html
<style>
  .box {
    width: 100px;
    height: 100px;
    border: 4px solid hotpink;
    border-radius: 50%;
  }
</style>

<div class="box"></div>
```

`border-radius` can do some funky and wild stuff, and we'll learn more about it in [later in this course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius).
