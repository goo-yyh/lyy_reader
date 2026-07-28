# ProgressBar

Source: https://courses.joshwcomeau.com/css-for-js/03-components/18-workshop-progress

Let's build a `ProgressBar`!

> Video skipped.

[View the solution code on Github](https://github.com/css-for-js/mini-component-library/blob/solution/src/components/ProgressBar/ProgressBar.js)

## Native vs. custom

HTML comes with a `<progress>` element. In some cases, you may wish to use that element rather than build something custom from scratch.

[Progress elements can be styled](https://css-tricks.com/html5-progress-element/), but only on Chrome and Safari. Even then, support for animations is limited, and there are likely many designs that will not be possible using native `<progress>`.

If we choose to build our own element, as we do in this workshop, we need to make sure our alternative is just as usable and accessible as the native element. [This MDN doc](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role) explains how to use this role correctly.

## Trimmed corners

We can use wrapping elements to trim corners of all children with `overflow: hidden`.

```jsx
const Trimmer = styled.div`
  border-radius: 16px;
  overflow: hidden;
`;
```

This is useful in our ProgressBar because it allows us to round the edges of the `<Bar />` element in exactly the right way, as it approaches 100%.

## Concentric circles

When we nest elements that use `border-radius`, we need to tweak the outer element to be *more curved* than the inner one.

We discuss this strategy in depth [in Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius).

## Alternative approaches

Several students have suggested using a linear-gradient to create the progress-bar aesthetic. This removes the need for `BarWrapper`, since we don't have to trim the corners of a child element.

There are two reasons I've opted not to use that approach here:

1. If we wanted to animate this progress bar, the transform-based solution will be more fluid and performant.
2. Creating a sharp edge with a gradient is a bit tricky, and it's beyond what we've seen in the course so far. We'll learn more about this approach in
  
  Module 9
  
  .

Those caveats aside, it's totally valid to use gradients to create a progress bar! If you've gone with this approach, you don't have to change anything. 💯
