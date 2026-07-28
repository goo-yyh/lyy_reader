# Managing `z-index`

A maintainable layer system has two jobs:

1. define a small number of intentional layers at each boundary;
2. prevent a component's internal numbers from competing with unrelated parts of the page.

Large numbers are not inherently invalid. The problem is using numbers without knowing which stacking context compares them.

## Let tree order work when semantics allow it

Decorative siblings can often be ordered in the DOM so the foreground is painted later:

![A card sitting in front of four decorative blobs](../../images/03_rendering_logic_ii_08_01_a_card_sitting_in_front_of_4_decorative_blobs.png)

```html
<style>
  .card-wrapper {
    position: relative;
  }

  .decoration {
    position: absolute;
  }

  .card {
    position: relative;
    padding: 24px;
    background: white;
  }
</style>

<div class="card-wrapper">
  <span class="decoration" aria-hidden="true"></span>
  <article class="card">Card content</article>
</div>
```

Both siblings are positioned and have `z-index: auto`, so the later `.card` is painted over the decoration.

Do not reorder meaningful or interactive content solely for paint order. DOM order affects reading order, sequential focus, and source-order fallbacks. A decorative `aria-hidden` element is a safe candidate; a form or navigation region usually is not.

## Isolate a component's internal layers

Suppose the middle pricing card should overlap the other two:

![Three pricing cards with the center card elevated](../../images/03_rendering_logic_ii_08_03_3_pricing_cards_side_by_side_with_the_center_card_elevated_above.png)

```html
<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .pricing {
    isolation: isolate;
    display: flex;
    align-items: center;
  }

  .plan {
    position: relative;
    z-index: 1;
  }

  .plan.featured {
    z-index: 2;
    transform: scale(1.05);
  }
</style>

<header class="site-header">Plans</header>
<section class="pricing">
  <article class="plan">Starter</article>
  <article class="plan featured">Pro</article>
  <article class="plan">Enterprise</article>
</section>
```

`isolation: isolate` creates a stacking context without moving the element or assigning it an external stack level. Inside `.pricing`, levels `1` and `2` order the cards. Outside, `.pricing` is one atomic item, so a card cannot slip between unrelated header layers.

![A shadow bug caused by cards and the header competing in one context](../../images/03_rendering_logic_ii_08_04_3_pricing_cards_side_by_side_but_with_a_shadow_bug_highlighted_with_an_annotation.png)

This boundary should be intentional. Do not isolate a component whose descendants genuinely need to compete with sibling page regions.

## Define named page layers

At the application shell, use a small documented scale:

```css
:root {
  --layer-base: 0;
  --layer-raised: 10;
  --layer-sticky: 20;
  --layer-overlay: 30;
  --layer-toast: 40;
}

.site-header {
  position: sticky;
  z-index: var(--layer-sticky);
}

.legacy-overlay {
  position: fixed;
  z-index: var(--layer-overlay);
}
```

Names communicate purpose better than arbitrary numbers. Leave gaps if the system needs local intermediate levels, but remember that a custom property does not make `z-index` global: the value is still interpreted within the element's stacking context.

A useful architecture is:

```text
root context
├── ordinary page regions
├── sticky application chrome
├── legacy overlay root
└── notifications

component context
├── background decoration
├── ordinary content
└── local tooltip or badge
```

The component scale can use `-1`, `0`, `1`, and `2` without colliding with the shell scale because the component is isolated.

## Use the browser's top layer for top-layer UI

Modal `<dialog>` elements opened with `showModal()` and open popovers are placed in the browser-managed **top layer**. This is a different mechanism from a large `z-index`.

```html
<button popovertarget="account-menu">Account</button>

<div id="account-menu" popover>
  <a href="/profile">Profile</a>
  <button type="button">Sign out</button>
</div>
```

An open popover participates in the top layer and is not trapped by ordinary ancestor stacking contexts or `overflow` clipping. Top-layer order is managed by the browser; ordinary `z-index` only orders content inside comparable top-layer entries.

Use top-layer primitives when their interaction model fits. A React portal merely changes DOM placement; it does not itself create top-layer behavior.

## A practical policy

- Prefer normal layout and tree order for uncomplicated, non-interactive decoration.
- Create a local context with `isolation: isolate` when component descendants use stack levels.
- Keep a short, named scale for the few page-level regions that must compete.
- Prefer `<dialog>`, popovers, and other native top-layer features for appropriate global UI.
- Avoid identity transforms or opacity hacks just to create a layer; they have additional rendering and containing-block effects.
- Treat a new three- or four-digit value as a signal to inspect the context tree first.

The complete list of stacking-context triggers is maintained in [MDN's stacking context reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context), and the [top layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer) is documented separately.
