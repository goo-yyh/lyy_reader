# Exercises, Part 2

These exercises add global styles and dynamic variants to the migration work from the previous set.

## Framed Art

Convert the global `body` rules with [`createGlobalStyle`](https://styled-components.com/docs/api#createglobalstyle), and convert the frame-specific classes into local styled components.

```jsx
function App() {
  return (
    <>
      <main className="gallery">
        <figure className="frame">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="A quiet landscape"
          />
          <figcaption>
            Evening Study
          </figcaption>
        </figure>
      </main>
    </>
  );
}
```

```css
body {
  margin: 0;
  background: hsl(35deg 35% 90%);
  font-family: Georgia, serif;
}

.gallery {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 2rem;
}

.frame {
  width: min(100%, 28rem);
  margin: 0;
  padding: 1rem;
  border: 0.75rem solid hsl(30deg 25% 25%);
  background: white;
  box-shadow: 0 1rem 2rem
    hsl(30deg 20% 10% / 0.2);
}

.frame img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.frame figcaption {
  margin-top: 0.75rem;
  text-align: center;
}
```

The `body` rules belong in `GlobalStyles`; `Gallery` and `Frame` should own the rest. Render `<GlobalStyles />` once alongside the application content.

### Why the fragment is useful

A React component must return one expression. A fragment groups siblings without adding an extra DOM element:

```jsx
function App() {
  return (
    <>
      <GlobalStyles />
      <Gallery />
    </>
  );
}
```

The short `<>...</>` syntax is appropriate when the fragment needs no prop or key. Use the explicit [`<Fragment>` form](https://react.dev/reference/react/Fragment) when a key or other supported fragment prop is required.

## Icon Buttons

Convert the classes below to styled-components. Use a transient `$size` prop or a CSS custom property for the dynamic size, and keep the accessible label on the real button.

```jsx
function IconButton({
  label,
  size = 40,
  children,
  ...delegated
}) {
  return (
    <button
      {...delegated}
      className="icon-button"
      aria-label={label}
      style={{ '--button-size': `${size}px` }}
    >
      <span
        className="icon"
        aria-hidden="true"
      >
        {children}
      </span>
    </button>
  );
}
```

```css
.icon-button {
  display: inline-grid;
  width: var(--button-size);
  height: var(--button-size);
  padding: 0;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: hsl(220deg 15% 20%);
  color: white;
  cursor: pointer;
}

.icon-button:hover {
  background: hsl(220deg 15% 30%);
}

.icon-button:focus-visible {
  outline: 3px solid hsl(210deg 90% 60%);
  outline-offset: 3px;
}

.icon-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.icon {
  display: block;
  width: 60%;
  height: 60%;
}
```

Acceptance criteria:

- spreading `...delegated` must continue to support `onClick`, `disabled`, and other button props;
- the underlying element must remain a `<button>`;
- the icon must stay hidden from assistive technology because `aria-label` supplies the accessible name;
- hover, focus-visible, and disabled behavior must remain independently testable;
- changing `size` must not create a new component definition during render.
