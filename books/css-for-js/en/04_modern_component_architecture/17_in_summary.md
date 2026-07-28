# Summary

Component-based applications need several ways to express visual variation. The goal is not to force every case through one API; it is to make each variation predictable, discoverable, and owned by the right component.

## A practical decision guide

| Requirement | Prefer | Reason |
| --- | --- | --- |
| A small, recurring semantic choice | A prop or `data-*` attribute | The component exposes a deliberate, documented API. |
| A feature-specific appearance | Composition with `styled(Component)` | The reusable base stays small while the feature owns its special treatment. |
| A component always changes inside a common parent | A contextual component selector | The structural rule is automatic and remains beside the styles it changes. |
| A value has many possible numeric or color values | A CSS custom property | The stylesheet keeps the rule while the caller supplies only data. |
| Page-wide defaults, fonts, or resets | Global styles | These rules genuinely belong to the document rather than one component. |
| The same appearance needs different HTML semantics | The `as` prop or an explicit polymorphic API | Markup can change without duplicating presentation. |
| A true one-off adjustment | A forwarded `className` | It provides a controlled escape hatch without expanding the core API. |

## Core variants

Use a small set of props for differences that are meaningful throughout the product:

```jsx
<Button variant="ghost" size="small">
  Save
</Button>
```

Names such as `variant="ghost"` describe a supported design choice. Avoid turning every CSS declaration into a prop. An API made of `backgroundColor`, `cornerRadius`, `hoverEffect`, and dozens of similar options merely recreates CSS in a harder-to-use form.

When a variant is temporary or only belongs to one feature, compose it:

```jsx
import Button from './Button';

const SpookyButton = styled(Button)`
  font-family: 'Spooky Halloween Font';
  background-color: orange;
  color: black;
`;
```

If the specialized design later becomes common, it can be promoted into the base component's public variants. Component APIs can evolve as evidence accumulates.

## Contextual styles

Use a component selector when a child should always change in a stable structural context:

```jsx
const ButtonBase = styled.button`
  border-radius: 0.5rem;

  ${ButtonGroup} & {
    border-radius: 0;
  }
`;
```

This removes a memory burden from every caller: buttons in `ButtonGroup` adjust automatically. Keep this technique for common relationships among small components. Importing a large feature component into a low-level primitive reverses the dependency direction and may interfere with code splitting.

If an import would create the wrong dependency, a stable data attribute can express the relationship instead:

```jsx
const ButtonGroup = styled.div.attrs({
  'data-layout': 'button-group',
})`
  display: flex;
`;

const Button = styled.button`
  border-radius: 0.5rem;

  [data-layout='button-group'] & {
    border-radius: 0;
  }
`;
```

This avoids the JavaScript import, but it replaces an explicit module dependency with a string contract. Renaming or removing `data-layout="button-group"` can silently break the selector, so document and test that contract.

## Preserve semantics and accessibility

Styling does not change what an element means. Use buttons for actions, links for navigation, labels for form controls, and native controls when they already provide the required behavior. If `as` changes the rendered element, verify that keyboard behavior, attributes, and accessible naming still match the new element.

Visual states such as hover, focus, disabled, invalid, and loading are part of the component API too. They should be designed and tested alongside the default state, not added as last-minute patches.

## A useful review sequence

When a component starts accumulating options, ask:

1. Is this a recurring semantic choice? Add a focused prop or data attribute.
2. Is it a high-cardinality value? Pass data through a CSS custom property.
3. Is it unique to one feature? Compose a specialized component nearby.
4. Does it always follow a stable parent-child relationship? Use a contextual selector.
5. Is it genuinely exceptional? Use the smallest escape hatch and keep it local.

A “single source of styles” does not require every rule to live in one enormous file. It means each styling responsibility has one clear owner, so a reader can determine which rules affect an element without searching through unrelated features.
