# Breadcrumbs

Breadcrumbs show a page's position within a content hierarchy and provide links back to broader parent sections. They are common in stores, documentation, and other deeply nested information architectures.

![An Amazon listing page with the breadcrumbs highlighted](../../images/04_modern_component_architecture_12_01_a_screenshot_of_an_amazon_listing_page_with_the_breadcrumbs_highlighted.png)

![A yo-yo store listing page with the breadcrumbs highlighted](../../images/04_modern_component_architecture_12_02_a_screenshot_of_a_yoyo_store_listing_page_with_the_breadcrumbs_highlighted.png)

## Structure and accessibility

The [WAI-ARIA breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) recommends:

- a navigation landmark with an accessible label;
- an ordered list that represents the hierarchy;
- links for previous levels;
- `aria-current="page"` on the item representing the current page;
- decorative separators that are not exposed as navigation content.

The DOM order should match the hierarchy from broadest to most specific. Visual reordering would make the component harder to understand for keyboard and screen-reader users.

## Implementation

```jsx
import styled from 'styled-components';

const Breadcrumbs = ({ children }) => {
  return (
    <nav aria-label="Breadcrumb">
      <BreadcrumbList>{children}</BreadcrumbList>
    </nav>
  );
};

const Crumb = ({
  href,
  isCurrentPage = false,
  children,
}) => {
  return (
    <CrumbWrapper>
      <CrumbLink
        href={href}
        aria-current={
          isCurrentPage ? 'page' : undefined
        }
      >
        {children}
      </CrumbLink>
    </CrumbWrapper>
  );
};

const App = () => (
  <Breadcrumbs>
    <Crumb href="/">Home</Crumb>
    <Crumb href="/living">Living Room</Crumb>
    <Crumb href="/living/couches">
      Couches
    </Crumb>
    <Crumb
      href="/living/couches/sectionals"
      isCurrentPage
    >
      Sectionals
    </Crumb>
  </Breadcrumbs>
);

const BreadcrumbList = styled.ol`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const CrumbWrapper = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  & + &::before {
    content: '';
    width: 0.45em;
    height: 0.45em;
    border-top: 1px solid;
    border-right: 1px solid;
    opacity: 0.45;
    transform: rotate(45deg);
  }
`;

const CrumbLink = styled.a`
  color: inherit;
  text-underline-offset: 0.2em;

  &[aria-current='page'] {
    font-weight: 700;
    text-decoration: none;
  }

  &:hover {
    text-decoration-thickness: 0.15em;
  }

  &:focus-visible {
    outline: 3px solid royalblue;
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

export default App;
```

The separator is drawn with borders on an empty pseudo-element, so it does not introduce a slash character that could be announced as content. The adjacent-sibling selector `& + &::before` adds a separator only before crumbs that follow another crumb.

## Exercise

Extend the component without weakening its semantics:

1. Add a `maxItems` option that collapses middle crumbs into an ellipsis menu on narrow layouts.
2. Ensure the hidden crumbs remain keyboard accessible through a real button and menu implementation.
3. Test long translated labels and wrapping.
4. Verify that the current page remains identifiable without relying on color alone.
