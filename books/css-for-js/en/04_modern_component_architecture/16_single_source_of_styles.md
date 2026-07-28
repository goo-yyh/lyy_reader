# Single Source of Styles

Source: https://courses.joshwcomeau.com/css-for-js/03-components/15-single-source

> Video skipped.

In this video, we look at a challenging problem involving “contextual styles”. How do we allow components to take on different styles in different contexts *without* "reaching in" and styling other elements?

Our goal is to update the code below so that `TextLink` has black, underlined text when it's inside the `Quote` component. When it's rendered outside the `Quote` component, it should be blue, and not have an underline.

It's important to stress: **we haven't learned how to do this yet.** I want to give you the chance to think about this problem, to see *why* it's tricky. I don't expect you to be able to solve it yet, however.

Here's the playground. Spend a few minutes working on this problem, then watch the video to see how to solve it.

As a hint: [“Referring to other components”](https://styled-components.com/docs/advanced#referring-to-other-components) in the docs will help!

## Working through the problem

> Video skipped.

Our solution applies TextLink styles when `TextLink` is found within `QuoteContent`:

```jsx
const TextLink = styled.a`
  /* Standard styles: */
  color: blue;
  text-decoration: none;

  /* Styles when rendered inside a quote: */
  ${QuoteContent} & {
    color: black;
    text-decoration: revert;
  }
`;
```

I call this approach **“Inversion of control nesting”**. It's the opposite from how many developers think about nesting, where we always start from the parent:

```jsx
// Standard nesting.
// **DON'T do this**
const Aside = styled.aside`
  /* Standard styles */

  ${TextLink} {
    color: black;
    text-decoration: revert;
  }
`;
```

With this approach, we avoid "reaching in" and setting TextLink styles from within another component. As a bonus, it colocates all relevant TextLink styles in the same place.

Another huge bonus: *we aren't relying on our own memory*.

Imagine if we had solved this using a `variant` prop instead:

```jsx
<Quote by="unknown">
  Using a
  <TextLink variant="quote" href="">variant</TextLink>
  is one possible way to do this.
</Quote>
```

This approach works alright, but it requires that we **remember** to use `variant="quote"` whenever we add a new quote. I know myself well enough to know that I will not remember to do this 100% of the time, leading to a very inconsistent UI.

(Additionally, sometimes it isn't possible to add specific props like this, if the quote and link are sourced in a CMS or written in Markdown!)

There is a downside to this approach, however: we need to import the parent component, so that we can reference it in our styles. This *can* bloat our bundles, and hurt performance.

How do we avoid this downside? We should only use this approach for "common" situations, not one-offs.

We'll discuss this approach more in the next lesson, as we review the different tools we have for managing styles.
