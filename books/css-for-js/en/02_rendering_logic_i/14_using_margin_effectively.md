# Using Margin Effectively

Margin collapse is nuanced, but margin itself is not a mistake. It remains a useful tool when the element applying it genuinely owns the relationship to its surroundings.

![Illustration of a glue stick.](../../images/02_rendering_logic_i_14_01_cute_illustration_of_a_gluestick.png)

A helpful metaphor is glue: adding outer margin to a reusable component “pre-glues” it to an unknown neighbor.

## Keep reusable leaves neutral

Suppose a media component always adds outer spacing:

```jsx
function VideoClip({ src }) {
  return (
    <video
      controls
      src={src}
      style={{ marginBlock: 32 }}
    />
  );
}
```

The component may look correct in an article, but the same margin becomes a liability in a dense gallery, a full-bleed hero, or a strip of adjacent clips. The leaf component does not know which layout will contain it.

Prefer making the leaf responsible for its own intrinsic presentation, not external placement:

```jsx
function VideoClip({ src, className }) {
  return (
    <video
      controls
      src={src}
      className={className}
    />
  );
}
```

The containing context can now choose the relationship:

```jsx
<VideoClip
  src="/clips/demo.mp4"
  className="article-media"
/>
```

```css
.article-media {
  display: block;
  max-inline-size: 100%;
  margin-block: 2rem;
}
```

Accepting `className` is one escape hatch. A `style` prop, a documented variant, or a wrapper can serve the same purpose. The important boundary is ownership: the caller knows where the component is being placed.

## Let the parent own repeated spacing

When a parent arranges a collection of peers, `gap` expresses the relationship directly:

```jsx
function Stack({ children, gap = '1rem' }) {
  return (
    <div
      className="stack"
      style={{ '--stack-gap': gap }}
    >
      {children}
    </div>
  );
}
```

```css
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--stack-gap);
}
```

```jsx
<Stack gap="1.5rem">
  <p>Introduction</p>
  <VideoClip src="/clips/demo.mp4" />
  <p>Explanation</p>
</Stack>
```

This approach has several benefits:

- Spacing appears only **between** children, not at the container edges.
- Flex/grid `gap` does not collapse.
- One parent controls the rhythm consistently.
- Reordering or conditionally removing a child does not leave a stray outer margin.

If switching the parent to Flexbox or Grid is not appropriate, a normal-flow stack can still centralize its margin policy:

```css
.prose > * {
  margin-block: 0;
}

.prose > * + * {
  margin-block-start: 1rem;
}
```

Only an element that follows another direct child receives a start margin. The first child has no outer start spacing, the last child has no outer end spacing, and the parent owns the rule.

## Choose the spacing tool by ownership

Use **padding** when the space belongs inside one component:

```css
.card {
  padding: 1.5rem;
}
```

Use **gap** when a flex, grid, or multi-column parent owns regular spacing between its children:

```css
.toolbar {
  display: flex;
  gap: 0.75rem;
}
```

Use **margin** when one box intentionally needs separation from a specific surrounding context:

```css
.article > .callout {
  margin-block: 2rem;
}
```

The contextual selector makes the ownership visible: this is article spacing for a callout, not an unconditional promise made by every callout everywhere.

## Avoid spacing by cancellation

This pattern is fragile:

```css
.component {
  margin: 2rem;
}

.special-layout .component {
  margin: 0;
}
```

Every new layout must know how to undo the component's assumption. Negative margins used only to cancel unknown positive margins create the same coupling.

Prefer a neutral component and opt into spacing at the composition site. Negative margin remains valid for deliberate overlap or edge alignment; the warning is about using it as an unexplained correction.

## Practice

This reusable alert is used both in article prose and in a compact sidebar:

```jsx
function Alert({ children }) {
  return (
    <aside style={{ marginBlock: 24 }}>
      {children}
    </aside>
  );
}
```

Refactor it so the alert remains neutral while each parent controls its own rhythm.

### Solution

Remove outer spacing from the leaf and accept a class:

```jsx
function Alert({ children, className }) {
  return (
    <aside className={className}>
      {children}
    </aside>
  );
}
```

Then define spacing where the component is composed:

```css
.article {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
```

The same alert can now participate in two layouts without overrides. Its internal padding, colors, and border can remain part of `Alert`; only the external relationship moved to the parents.
