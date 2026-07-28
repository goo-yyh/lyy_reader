# Designing a Shadow System

Shadows are most useful when they explain an interface: they can separate overlapping surfaces, suggest elevation, or draw attention to a temporary layer. A coherent system uses a small set of reusable shadows instead of inventing a new effect for every component.

## Start with hierarchy

Decide which surfaces need to appear above others before choosing blur or opacity values. A card resting on the page needs less separation than a menu, while a modal normally needs the strongest shadow.

![Interface mockup comparing low and high elevation shadows](../../images/10_little_big_details_14_01_fake_logo.svg)

Do not use a shadow when spacing, a border, or a background-color change already communicates the relationship. More shadows do not create more hierarchy; they often create noise.

## Choose one light direction

An interface feels more coherent when its shadows point in a consistent direction. A common convention is an imagined light above the page, which creates a positive vertical offset and a much smaller horizontal offset:

![Illustration of a light source above and to the left of several surfaces](../../images/10_little_big_details_14_02_illustration_showing_the_light_source_above_and_to_the_left.svg)

This is a design convention, not a physics simulation. Preserve the direction across elevation levels, then tune each level by eye. Components that represent direct light—such as an illuminated button—may intentionally use a different treatment.

## Define elevation tokens

Store the small set of approved shadows in custom properties. Higher levels generally use a larger offset and blur radius, but their alpha should be tuned so the result does not become a dark halo.

```css
:root {
  --shadow-color: 220deg 25% 12%;

  --shadow-1:
    0 1px 2px hsl(var(--shadow-color) / 0.18),
    0 2px 4px hsl(var(--shadow-color) / 0.08);
  --shadow-2:
    0 3px 6px hsl(var(--shadow-color) / 0.14),
    0 8px 16px hsl(var(--shadow-color) / 0.12);
  --shadow-3:
    0 8px 16px hsl(var(--shadow-color) / 0.12),
    0 24px 48px hsl(var(--shadow-color) / 0.18);
}

.card {
  box-shadow: var(--shadow-1);
}

.menu {
  box-shadow: var(--shadow-2);
}

.dialog {
  box-shadow: var(--shadow-3);
}
```

The names describe relationships rather than specific components. That makes it possible for a menu and a popover at the same elevation to share one token.

## Build depth with layers

A real shadow has a sharper, darker region near the object and a softer region farther away. Multiple comma-separated `box-shadow` layers approximate that shape more naturally than one very large blur:

```css
.floating-panel {
  box-shadow:
    0 1px 2px hsl(220deg 25% 12% / 0.24),
    0 6px 12px hsl(220deg 25% 12% / 0.14),
    0 18px 36px hsl(220deg 25% 12% / 0.1);
}
```

Each extra layer has a painting cost. Use only enough layers to make the hierarchy clear, and test scrolling and animation on a representative low-powered device. Avoid continuously animating large blurred shadows; animate `opacity` or `transform` on a prepared layer when possible.

## Tint shadows for their surroundings

Pure black often looks harsh on a colorful light surface. A dark, low-saturation version of the surrounding hue usually blends better. Keep the hue and saturation in a token so themes can replace the entire shadow system.

On dark surfaces, shadows alone may be almost invisible. Combine a restrained shadow with a subtle border or inner highlight:

```css
[data-theme="dark"] {
  --shadow-color: 230deg 60% 2%;
  --surface-border: hsl(0deg 0% 100% / 0.12);
}

.surface {
  border: 1px solid var(--surface-border, transparent);
  box-shadow: var(--shadow-2);
}

@media (forced-colors: active) {
  .surface {
    border: 1px solid CanvasText;
    box-shadow: none;
  }
}
```

The forced-colors rule preserves the boundary when custom shadow colors are ignored.

## Practice: create a three-level system

Create tokens for a resting card, an open menu, and a modal dialog. Use the same light direction at every level, add more separation as elevation increases, and provide a visible boundary in forced-colors mode.

### Solution

```html
<main class="demo">
  <article class="surface card">Resting card</article>
  <nav class="surface menu" aria-label="Account">Open menu</nav>
  <section class="surface dialog" role="dialog" aria-labelledby="dialog-title">
    <h2 id="dialog-title">Confirm changes</h2>
    <button type="button">Save</button>
  </section>
</main>

<style>
  :root {
    --shadow-color: 220deg 25% 12%;
    --shadow-card:
      0 1px 2px hsl(var(--shadow-color) / 0.16),
      0 2px 4px hsl(var(--shadow-color) / 0.08);
    --shadow-menu:
      0 3px 6px hsl(var(--shadow-color) / 0.14),
      0 10px 20px hsl(var(--shadow-color) / 0.12);
    --shadow-dialog:
      0 8px 16px hsl(var(--shadow-color) / 0.12),
      0 28px 56px hsl(var(--shadow-color) / 0.2);
  }

  .demo {
    display: grid;
    gap: 2rem;
    max-inline-size: 32rem;
    padding: 2rem;
    background: hsl(220deg 30% 96%);
  }

  .surface {
    padding: 1.25rem;
    border: 1px solid hsl(220deg 20% 30% / 0.12);
    border-radius: 0.75rem;
    background: white;
  }

  .card {
    box-shadow: var(--shadow-card);
  }

  .menu {
    box-shadow: var(--shadow-menu);
  }

  .dialog {
    box-shadow: var(--shadow-dialog);
  }

  @media (forced-colors: active) {
    .surface {
      border-color: CanvasText;
      box-shadow: none;
    }
  }
</style>
```

The three tokens share a downward direction. Blur, offset, and separation increase with elevation, while the explicit border keeps every surface distinguishable when shadows are unavailable.
