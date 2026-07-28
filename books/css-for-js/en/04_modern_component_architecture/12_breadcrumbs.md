# Breadcrumbs

Source: https://courses.joshwcomeau.com/css-for-js/03-components/11-breadcrumbs

Alright, enough theory: let's build some components!

We'll start with a `Breadcrumbs` component. Breadcrumbs are the helpful navigation links you often find near the top of e-commerce listing pages. They show the hierarchy of the content's structure, and let you quickly hop up to the parent or grandparent category page.

![A screenshot of an Amazon listing page with the breadcrumbs highlighted](../../images/04_modern_component_architecture_12_01_a_screenshot_of_an_amazon_listing_page_with_the_breadcrumbs_highlighted.png)

![A screenshot of a yoyo store listing page, with the breadcrumbs highlighted](../../images/04_modern_component_architecture_12_02_a_screenshot_of_a_yoyo_store_listing_page_with_the_breadcrumbs_highlighted.png)

In this lesson, we’ll build a component that can render breadcrumbs. Here’s the UI we’ll be creating:

**For this lesson, you have a choice:**

- You can treat this as an exercise, and attempt to implement the UI shown in that clip.
- Or, you can treat this like a typical video lesson, and see how I would implement this UI.

Here's the blank canvas we’ll start with:

Here's the video, where I walk through how to build this component:

> Video skipped.

Check out the [WAI-ARIA guidelines for Breadcrumbs](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/), along with a [specific implementation](https://www.w3.org/TR/wai-aria-practices/examples/breadcrumb/index.html).

In the video above, I neglected to add `aria-current="page"`, to indicate that the final breadcrumb is a reference to the current page. I've added it in the code below:

```jsx
import styled from 'styled-components';

const Breadcrumbs = ({ children }) => {
  return (
    <nav aria-label="Breadcrumb">
      <BreadcrumbList>{children}</BreadcrumbList>
    </nav>
  );
};

const Crumb = ({ href, isCurrentPage, children }) => {
  return (
    <CrumbWrapper>
      <CrumbLink
        href={href}
        aria-current={isCurrentPage ? 'page' : undefined}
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
    <Crumb href="/living/couch">Couches</Crumb>
    <Crumb href="/living/couch/sectional">
      Sectionals
    </Crumb>
  </Breadcrumbs>
);

const BreadcrumbList = styled.ol`
  padding: 0;
  margin: 0;
  list-style-type: none;
`;

const CrumbWrapper = styled.li`
  display: inline;
  --spacing: 12px;

  &:not(:first-of-type) {
    margin-left: var(--spacing);

    &::before {
      content: '/';
      opacity: 0.25;
      margin-right: var(--spacing);

      /*
        Note: The ideal version of this solution
        would instead use a transformed border,
        to avoid using a real character which
        could be announced by screen readers.

        For example, something like this:

          content: '';
          display: inline-block;
          transform: rotate(15deg);
          border-right: 1px solid;
          margin-right: var(--spacing);
          height: 0.8em;
       */
    }
  }
`;

const CrumbLink = styled.a`
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: revert;
  }
`;

export default App;
```
