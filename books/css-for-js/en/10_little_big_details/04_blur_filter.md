# Blur Filter

`blur()` applies a Gaussian blur to the rendered element. Its length controls the standard deviation: `blur(0)` is unchanged, and larger values spread the blur farther.

## Crop soft edges

Blurred pixels can extend beyond an element's original border box. Put the effect in an overflow-clipping wrapper when the edge must remain sharp:

```html
<div class="preview-frame">
  <div class="preview-art" aria-hidden="true"></div>
</div>

<style>
  .preview-frame {
    inline-size: 16rem;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: 0.75rem;
  }

  .preview-art {
    inline-size: 100%;
    block-size: 100%;
    background:
      radial-gradient(circle at 25% 30%, gold 0 8%, transparent 9%),
      linear-gradient(135deg, deeppink, royalblue);
    filter: blur(0.35rem);
    transform: scale(1.04);
  }
</style>
```

The slight scale keeps the blurred artwork from revealing a transparent seam at the wrapper edge.

## Blur is not concealment

A blur changes presentation only. The text, image, link, or answer remains available in the DOM and accessibility tree. Do not use CSS blur to protect private information or to represent content that is not yet available.

For a disclosure or quiz answer, control the actual state with HTML and JavaScript. The `hidden` attribute removes unrevealed content from rendering and the accessibility tree:

```html
<button type="button" aria-controls="answer" aria-expanded="false">
  Reveal answer
</button>
<p id="answer" hidden>Paris</p>

<script>
  const button = document.querySelector('[aria-controls="answer"]');
  const answer = document.querySelector('#answer');

  button.addEventListener('click', () => {
    const willShow = answer.hidden;
    answer.hidden = !willShow;
    button.setAttribute('aria-expanded', String(willShow));
  });
</script>
```

## Create a blurred glow

A blurred duplicate behind an opaque shape can create a soft glow. Mark the duplicate as decorative and keep it out of the interaction layer:

```html
<div class="orb">
  <div class="orb__glow" aria-hidden="true"></div>
  <div class="orb__face" aria-label="Decorative gradient orb"></div>
</div>

<style>
  .orb {
    position: relative;
    isolation: isolate;
    inline-size: 12rem;
    aspect-ratio: 1;
  }

  .orb__glow,
  .orb__face {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, deeppink, coral, gold);
  }

  .orb__glow {
    z-index: -1;
    filter: blur(1.5rem);
    opacity: 0.65;
    transform: scale(1.12);
  }
</style>
```

Large animated blurs are expensive. Keep the affected area bounded and prefer animating the glow's `opacity` or `transform` instead of its blur radius.
