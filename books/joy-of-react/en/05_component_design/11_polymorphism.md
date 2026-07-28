# Polymorphic Components

A polymorphic component can render different element types while preserving one visual or behavioral API. This is useful only when the chosen element still communicates the correct meaning.

## Semantics come before appearance

Consider a transaction dashboard with several controls:

![A dashboard mockup with transaction actions in the upper-right corner](../../images/05_component_design_11_01_mockup_of_a_dashboard_showing_a_list_of_transactions_with_some_actions_in_the_to.png)

![A closer view of Add Transaction, View Report, and Export All Data controls](../../images/05_component_design_11_02_zoom_in_of_the_previous_image_showing_3_actions_add_transaction_view_report_and.png)

They can share the same visual style without sharing the same HTML element:

- Use an anchor when activating the control navigates to a URL or resource.
- Use a button when activating it performs an action in the current interface.

For example, “View report” is an anchor if it opens `/reports/current`. “Export all data” is a button if JavaScript starts a background export, but it can be an anchor if the server already provides a downloadable URL.

Native semantics provide keyboard behavior, focus behavior, browser features, and assistive-technology roles. The [WAI-ARIA Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) and [Link Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/link/) describe the expected distinction. Styling a `<div>` to look clickable does not recreate these contracts.

## A semantic `LinkButton`

`LinkButton` can share one visual style while selecting its element from `href`:

```jsx
import styles from './LinkButton.module.css';

function LinkButton({
  ref,
  href,
  children,
  className = '',
  type = 'button',
  ...elementProps
}) {
  const appliedClassName = [
    styles.linkButton,
    className,
  ].filter(Boolean).join(' ');

  if (href != null) {
    return (
      <a
        {...elementProps}
        ref={ref}
        href={href}
        className={appliedClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      {...elementProps}
      ref={ref}
      type={type}
      className={appliedClassName}
    >
      {children}
    </button>
  );
}

export default LinkButton;
```

The nullish check is deliberate. An empty string is still an explicitly supplied link target, so `href=""` renders an anchor. Only `null` and `undefined` select the button branch.

Branching repeats a small amount of markup, but each branch has a clear native contract:

- The anchor receives `href` and link-specific props such as `target`, `rel`, and `download`.
- The button receives a safe default `type="button"` and button-specific props such as `disabled`.
- In React 19, `ref` reaches whichever native element the selected variant renders.

JavaScript cannot prevent a caller from passing an inappropriate attribute to a branch, so documentation and tests still matter. TypeScript can make the variants mutually exclusive.

## Styling both elements

The same class can normalize their appearance without erasing visible focus:

```css
.linkButton {
  appearance: none;
  margin: 0;
  border: 0;
  padding: 0;
  background: transparent;
  color: royalblue;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}

.linkButton:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
```

CSS makes the elements look related; HTML preserves their different meaning.

## The dynamic-tag technique

Polymorphism can also be controlled with an explicit `as` prop:

```jsx
function Box({
  as: Tag = 'div',
  ...elementProps
}) {
  return <Tag {...elementProps} />;
}
```

`Tag` begins with a capital letter because lowercase JSX names are interpreted as literal HTML tag names. At runtime, `Tag` can hold `'section'`, `'article'`, a router link component, or another React component.

This concise technique is appropriate when the variants truly share one prop contract. Branches are often clearer when different elements require different defaults, validation, accessibility behavior, or types. Polymorphism is the design capability; a single dynamic JSX tag is only one implementation technique.

## Describing the variants in TypeScript

A discriminated union can associate each variant with the correct native props and ref type:

```tsx
type AnchorVariant =
  React.ComponentPropsWithRef<'a'> & {
    href: string;
  };

type ButtonVariant =
  React.ComponentPropsWithRef<'button'> & {
    href?: never;
  };

type LinkButtonProps =
  | AnchorVariant
  | ButtonVariant;
```

With this contract, `href` selects an anchor and button-only usage omits `href`. Editors can then suggest the relevant attributes, and a ref resolves to `HTMLAnchorElement` or `HTMLButtonElement` according to the chosen variant.

Avoid making every component polymorphic. Each additional element type expands the semantic, styling, testing, and typing surface. Use the pattern when several valid semantic variants genuinely need the same component API.
