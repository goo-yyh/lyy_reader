# Gotchas

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/15-gotchas

When working with 3D transforms, there are lots of speed bumps we have to watch out for. This lesson will dig into some of the problems I've run into. We'll also learn more about how 3D rendering contexts work!

## Applying perspective to descendants

In the “flip cards” demo, you might've noticed that we can trigger a [“doom flicker”](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions#doom-flicker) depending on where we hover:

**Why does this happen?** Well, when we hover over the card, we cause it to rotate. If our cursor is near the bottom of the card, this means that it'll rotate *away from the cursor*, which means that it'll no longer be hovered. And so the element keeps flickering between the hover and non-hover states.

This is the same problem we saw when we talked about doom flickers [with 2D transitions](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions#doom-flicker). And we can solve it using the same strategy: we should apply the `transform` to a *child*, so that the element listening for `:hover` doesn't move.

For whatever reason, this effect is even worse in Firefox, causing the hover event to trigger sporadically and inconsistently.

Essentially, then, we need:

1. A shared parent that sets
  
  perspective
2. A wrapper over each individual card that listens for hover/focus
3. A child that applies the transition when its wrapper is hovered/focus

Here's my first shot at setting this up:

With these changes, you should see something like this:

So, the good news is that there's no more doom flicker… the bad news is that we seem to have broken the perspective projection! It doesn't appear to be rotating in 3D anymore.

**Here's the problem:** the `transform-style` property is *not inheritable*. It creates a 3D rendering context, but only *direct children* can participate in this context by default.

In the previous demo, this wasn't a problem, since there was a direct parent-child relationship:

```html
<div class="wrapper"> <!-- Creates a 3D rendering context -->
  <a class="card-link"></a> <!-- Applies a 3D transform -->
</div>
```

*Now,* though, the transformed element is a *grand*child of the `.wrapper` that creates the 3D rendering context:

```html
<div class="wrapper"> <!-- Creates a 3D rendering context -->
  <a class="card-link"> <!-- Listens for hover/focus -->
    <article class="card"></article> <!-- Applies a 3D transform -->
  </a>
</div>
```

The really frustrating thing about this is that *it recently changed.* Until 2021, this demo would have worked fine in all browsers except Firefox. It turns out that Firefox was the only one actually following the spec, however, and so even though it's *way* less convenient, this is actually the correct behaviour.

**So how do we fix it?** We need to apply `transform-style: preserve-3d` to the middle layer, `.card-link`:

```html
<style>
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
  }
  .card-link {
    display: block;
    /* 👇 This is the key change: */
    transform-style: preserve-3d;
  }
</style>

<div class="wrapper">
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/safari.png"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/edge.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/opera.svg"
      />
    </article>
  </a>
</div>
```

**This was bewildering to me at first, but I've figured out what's going on here.** Let's unpack it.

By default, `transform-style: preserve-3d` creates a brand-new 3D rendering context. This is what's happening on `.wrapper`.

**But!** If a direct child *also* sets `transform-style: preserve-3d`, it doesn't create a *new* context, it *forwards the context downwards,* extending the 3D rendering context so that grandchildren can participate.

In other words, `transform-style: preserve-3d` acts as a sort of bridge, allowing descendants to participate in an ancestor's 3D rendering context. We can repeat this trick as many times as we wish; as long as each layer sets `transform-style: preserve-3d`, the 3D rendering context will be chained along.

*What about `perspective`?* This property isn't inheritable either, but fortunately, we don't have to worry about it. The perspective applies directly to the 3D rendering context. As long as our descendants have access to the 3D rendering context, the perspective will apply automatically.

If you find yourself running into this bug, and you're not sure how to fix it, **I have a quick set of steps you can follow:**

1. Locate the ancestor that creates the 3D rendering context (this will be the element that sets
  
  perspective
  
  ).
2. Locate the descendant that applies a 3D transform (eg.
  
  transform: rotateX()
  
  ).
3. Apply the following CSS declaration to each element between the two:
  
  transform-style: preserve-3d;
  
  . This will ensure that the 3D rendering context is passed through all the layers, and can be used by the transformed descendant.

> The “inherit” keyword
>
> Instead of setting `transform-style: preserve-3d` on the child, we can also use the special `inherit` keyword:
>
> ```css
> .wrapper {
>   perspective: 500px;
>   transform-style: preserve-3d;
> }
> .card-link {
>   transform-style: inherit;
> }
> ```
>
> As we learned [way back in Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance#forcing-inheritance), `inherit` copies the value for this property from its parent.
>
> I like this approach, because it feels like it communicates my intent, semantically. The children aren't creating a brand-new 3D rendering context, they're inheriting the one created by their parent/ancestor!
>
> To be clear, though, both approaches work exactly the same way. The `inherit` keyword copy/pastes the `preserve-3d` value.

## Scrollburglars and broken rendering contexts

Alright, let's look at another issue from our original demo.

As we mouse over the final card, you may have noticed a scrollburglar sneak in:

Curiously, this only seems to happen on Chrome, and only on our original demo (moving the transforms to the grandchild appears to fix it?). I believe that this is likely a browser bug, but unfortunately, these sorts of bugs aren't so rare. I imagine it's tough to correctly identify when a 3D transform overflows!

Let's suppose we want to fix it. Maybe we can do this by clamping the overflow with `overflow: hidden`?

Well, let's see:

```html
<style>
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
    /* 👇 This is the new declaration */
    overflow: hidden;
  }
</style>

<div class="wrapper">
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/safari.png"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/edge.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/opera.svg"
      />
    </article>
  </a>
</div>
```

This fixes the scrollburglar, **but it breaks the 3D rendering context:**

It turns out that the element that creates the 3D rendering context (`.wrapper`, in this case) is a bit temperamental?. There are a *whole bunch* of CSS properties that, when applied to the same element, will disable the 3D rendering context.

The list includes:

- overflow
- clip-path
- opacity
- filter
- mix-blend-mode

**How do we fix it?** We need to move these properties to a different element.

For example, to fix our scrollburglar, maybe we can add `overflow: hidden` to a new parent element:

```html
<style>
  /* 👇 Applied to a new selector */
  .outer-wrapper {
    overflow: hidden;
  }
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
  }
  .card-link {
    transform-style: inherit;
  }
</style>

<!-- 👇 Brand new “outer-wrapper” tag: -->
<div class="outer-wrapper">
  
  <!-- Unchanged “wrapper”: -->
  <div class="wrapper">
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/safari.png"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/edge.svg"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/opera.svg"
        />
      </article>
    </a>
  </div>
</div>
```

Ana Tudor has an incredible blog post that documents all of these concerns, and includes workarounds:

- Things to Watch Out for When Working with CSS 3D

Ultimately, it can take a bit of time to get comfortable with some of the limitations and edge-cases with 3D transforms in CSS, but once you get the hang of it, it unlocks a ton of incredible possibilities.

For example, a few years ago I recreated Windows 98's "file transfer" animation:

The "moon" that rotates around the earth slips neatly behind the planet because it's using `transform-style: preserve-3d`. No z-indexes needed to be juggled for this effect.

The code for this demo is beyond the scope of the course, but you can [view its source on Github](https://github.com/joshwcomeau/guppy/blob/master/src/components/WhimsicalInstaller/WhimsicalInstaller.js).
