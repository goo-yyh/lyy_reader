# Clipping Exercises

Try each task independently before comparing the complete solution.

## 1. Drop-in text

Reveal a highlighted label from its top edge while it moves downward a short distance. The final state must remain readable when animation is disabled.

### Solution

```html
<p class="highlighted">A carefully clipped entrance</p>

<style>
  @keyframes unfurl {
    from {
      clip-path: inset(0 0 100% 0);
      transform: translateY(-0.75rem);
    }

    to {
      clip-path: inset(0);
      transform: translateY(0);
    }
  }

  .highlighted {
    inline-size: fit-content;
    padding: 0.75rem 1.25rem;
    border-radius: 0.35rem;
    background: hsl(50deg 100% 70%);
    font: 700 1.25rem/1.2 system-ui;
    animation: unfurl 700ms ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    .highlighted {
      animation: none;
    }
  }
</style>
```

`clip-path: inset(0 0 100% 0)` collapses the visible region toward the top without changing layout. `transform` adds movement, while `both` applies the first and last keyframe styles outside the active interval. With animation removed, the base rule remains fully visible.

## 2. Rising navigation label

Create a link whose accent-colored copy rises from the bottom on hover and keyboard focus. The duplicate must not be announced twice by assistive technology.

### Solution

```html
<nav aria-label="Primary">
  <a class="nav-link" href="#work">
    <span>Selected work</span>
    <span class="nav-link__reveal" aria-hidden="true">Selected work</span>
  </a>
</nav>

<style>
  .nav-link {
    position: relative;
    display: inline-block;
    color: hsl(225deg 18% 20%);
    font: 650 1.25rem/1.2 system-ui;
    text-decoration-thickness: 0.12em;
    text-underline-offset: 0.2em;
  }

  .nav-link__reveal {
    position: absolute;
    inset: 0;
    color: hsl(333deg 100% 42%);
    clip-path: inset(100% 0 0);
    filter: drop-shadow(0 0 0.2rem white);
    pointer-events: none;
    transition: clip-path 300ms ease-out;
  }

  .nav-link:is(:hover, :focus-visible) .nav-link__reveal {
    clip-path: inset(0);
  }

  .nav-link:focus-visible {
    outline: 0.2rem solid currentColor;
    outline-offset: 0.25rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .nav-link__reveal {
      transition: none;
    }
  }
</style>
```

The first span supplies the link's accessible name. The absolutely positioned copy is presentational, so `aria-hidden="true"` prevents duplicate announcement and `pointer-events: none` keeps hit testing on the link. `:focus-visible` gives keyboard users both the reveal and an unambiguous outline.
