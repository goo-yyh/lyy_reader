# Applying Container Queries at Component Boundaries

The element being measured and the element being restyled should normally be separate:

```html
<div class="card-shell">
  <article class="card">
    <h2>Container-aware card</h2>
    <p>This content changes layout when its shell becomes wide enough.</p>
  </article>
</div>
```

```css
.card-shell {
  container: card / inline-size;
}

.card {
  display: grid;
  gap: 1rem;
}

@container card (inline-size >= 30rem) {
  .card {
    grid-template-columns: 10rem minmax(0, 1fr);
  }
}
```

A size query styles descendants of the matching container. It cannot restyle the container itself based on its own measured size. This wrapper pattern also makes the containment boundary explicit.

## Choosing the boundary

Choose the nearest ancestor whose assigned space represents the component's real constraint:

- A grid item is often a good container for the card inside it.
- A page shell is too broad if the component can also appear in a sidebar.
- An inner decorative wrapper is too narrow if padding outside it is part of the usable-space decision.
- Portaled UI is no longer a DOM descendant of the trigger's containers; it needs a container in the portal subtree.

Name containers when nested components could otherwise bind to the wrong ancestor. Avoid declaring every element as a size container “just in case”; containment changes sizing behavior and makes the dependency graph harder to understand.

## CSS-in-JS

CSS-in-JS tools do not change the platform model. The generated query still needs a container ancestor and a descendant target:

```jsx
const CardShell = styled.div`
  container: card / inline-size;
`;

const Card = styled.article`
  display: grid;
  gap: 1rem;

  @container card (inline-size >= 30rem) {
    grid-template-columns: 10rem minmax(0, 1fr);
  }
`;

function ResultCard({ children }) {
  return (
    <CardShell>
      <Card>{children}</Card>
    </CardShell>
  );
}
```

Inspect the emitted CSS and actual DOM if a query does not match. Framework component nesting is not necessarily DOM ancestry, and a portal or conditional wrapper can change which container is selected.

Use container queries when a component should respond to allocated space. Keep a media query when the decision belongs to the viewport, print environment, input capability, or user preference.
