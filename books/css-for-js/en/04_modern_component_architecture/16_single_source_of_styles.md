# Single Source of Styles

A reusable component becomes difficult to reason about when other components reach in and override its internals. Contextual styling gives us a better option: the component can define how it changes in a known structural context while continuing to own all of its styles.

Suppose `TextLink` should normally be blue without an underline, but links inside a quotation should inherit the quotation's color and be underlined.

## Component selectors

styled-components lets one styled component appear inside another component's selector. The parent component must be declared first:

```jsx
const QuoteContent = styled.blockquote`
  margin: 0;
  padding-inline-start: 1rem;
  border-inline-start: 3px solid currentColor;
`;

const TextLink = styled.a`
  color: blue;
  text-decoration-line: none;

  ${QuoteContent} & {
    color: inherit;
    text-decoration-line: underline;
    text-underline-offset: 0.15em;
  }
`;

function Example() {
  return (
    <>
      <TextLink href="/shipping">Read the shipping policy</TextLink>

      <QuoteContent>
        Design is not just what it looks like.{' '}
        <TextLink href="/design-notes">Read the notes</TextLink>
      </QuoteContent>
    </>
  );
}
```

The generated selector means “a `TextLink` that is a descendant of `QuoteContent`.” The `&` stands for the selector generated for `TextLink`.

This direction matters. Putting `${TextLink} { ... }` inside `QuoteContent` would make the parent responsible for a child's internals. Keeping the contextual rule in `TextLink` makes its normal and contextual styles visible together.

The styled-components documentation calls this pattern [referring to other components](https://styled-components.com/docs/advanced#referring-to-other-components). The referenced value must be a styled component, because styled-components needs its generated class name.

## Why not pass a prop?

A prop is appropriate when the difference represents an explicit choice:

```jsx
<TextLink emphasis="quiet" href="/details">
  View details
</TextLink>
```

It is less suitable when the rule should always follow structure. Requiring `context="quote"` on every link asks each caller to remember a design invariant. It may also be impossible when links come from Markdown or a content-management system.

A contextual selector makes that invariant automatic: moving the link into or out of `QuoteContent` changes its presentation without changing the link's props.

## Keep the dependency small

The child module must import the parent component so it can reference it. This creates an explicit module dependency. It does not automatically make every bundle larger—bundlers and code-splitting boundaries determine the result—but importing a feature-level page into a low-level component can pull code in the wrong direction or create a cycle.

Use component selectors for stable, common relationships between small reusable components, such as a link inside a quote or a button inside a button group. For a feature-specific, one-off appearance, compose a specialized component close to that feature instead.

## Exercise

Create a `ButtonGroup` and make adjacent buttons share a single visual outline. Keep the contextual border and radius rules inside `Button`, then verify that a standalone button is unchanged. This tests the central rule: the component that changes should continue to own the styles that change.
