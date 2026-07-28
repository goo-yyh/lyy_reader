# In Summary

Source: https://courses.joshwcomeau.com/css-for-js/03-components/16-summary

One of the hardest parts of working with styles in modern component-based applications is dealing with all the variations. Unfortunately, a single `Button` component might have *lots* of different presentations depending on the context.

In this module, we've seen a lot of ways to add or tweak styles, and it may not be clear which to use when. Let's review the methods we've seen, and consider when they come in handy.

## Core options through props

When we created our `Button` component, we added props for `variant` and `size`. For example:

```jsx
<Button
  variant="ghost"
  size="small"
>
  Click me
</Button>
```

Most of the reusable components we create will take a small number of props for their "core" options. These options will map to specific styles that get applied within the component.

## Composition with styled()

It's important not to add *too many* core options. It would be hard to use (not to mention maintain!) a component that worked like this:

```jsx
<Button
  fontFamily="Spooky"
  buttonSize="small"
  textSize="small"
  backgroundColor="orange"
  color="black"
  cornerRadius="small"
  hoverEffect="grow"
  focusStyles="default"
  disappearOnClick={true}
  isPartOfAGroup={false}
>
  Click me
</Button>
```

As our application grows, we'll wind up with lots of "one-off" requirements, like our `SpookyButton` from earlier. We can solve for these problems using composition:

```jsx
/* components/SpookyButton.js */
import Button from './Button';

const SpookyButton = styled(Button)`
  font-family: 'Spooky Halloween Font';
  background-color: orange;
  color: black;
`;

export default SpookyButton
```

How do we decide whether a property is a "core option" or a "one-off variant"? Admittedly, sometimes the line can be a little blurry. Use your best judgment, and remember that you can always change your mind later! If the `Button` component starts to feel too overwhelming, with too many options, consider extracting a couple composed variants to lighten the mental load.

The goal should be to have props for every-day common use cases, and one-offs for niche, specialized situations.

## Contextual styles

Sometimes, we want to apply a style only when it's within another component, or in a specific situation.

In these cases, it's less about picking the right prop for a job, and more about *changing the defaults*.

We saw this in the last lesson. It's a technique I call "Inversion of control nesting":

```jsx
const ButtonBase = styled.button`
  /* Standard styles omitted */

  ${ButtonGroup} & {
    border-radius: 0px;
  }
`;
```

This technique is useful when we want a change to be "implicit". It saves the developer (us) from having to remember to use a specific variant prop in a specific situation.

There is a bit of a blurry line here, though. Could we not say that `SpookyButton` is a contextual style, to be used whenever `Button` is inside `HalloweenPage`?

```jsx
// Button.js
import { Wrapper as HalloweenWrapper } from '../HalloweenPage';

const ButtonBase = styled.button`
  /* Standard styles omitted */

${HalloweenWrapper} & {
    font-family: 'Spooky Halloween Font';
    background-color: orange;
    color: black;
  }
`;
```

This accomplishes the exact same goal, but the tradeoffs are different:

- Pro:
  
  I can see these styles in the same spot as my other Button styles, letting me know that this variant exists.
- Pro:
  
  Makes the contextual styles "automatic". Developers don't need to remember to use
  
  SpookyButton
  
  , it happens automatically.
- Con:
  
  Bloats our JavaScript bundle. Because we need to import
  
  HalloweenPage
  
  , it means that any page that uses a Button also has to download all of the markup and code for the halloween page, even if it's the middle of February!
- Con:
  
  Having access to
  
  all possible
  
  contextual styles in 1 place can be overwhelming. Adds a lot of noise.

For super-niche styles like `HalloweenPage`, I think the cons outweigh the pros. We don't want to bloat our bundle *or* our style definition by adding all possible one-off variants.

By reserving this trick for common, every-day situations, we increase its power, since we're more likely to *pay attention* to them. If there are 30 contextual styles defined in 1 place, we'll probably just ignore them, since it's too much mental overhead to go through each of them.

> Removing the JS bloat
>
> The "inversion of control nesting" idea requires that we import the parent component. I know this makes a lot of JavaScript developers nervous, since it seems like it could inflate our JS bundle sizes!
>
> In my experience, it hasn't really been a problem. I reserve this trick for "low-level" components like `TextLink` and `Quote`. These components tend to be small, and really widely-used. This means that we aren't pulling in *that* many unnecessary components, and when we do, they tend to be quite tiny.
>
> That said, there *is* an alternative approach that avoids the import. **I don't recommend it** for most use cases, since it has its own tradeoffs, but it can be a worthwhile trick on *very* large or performance-sensitive applications, for advanced users.
>

>
> The alternative is to use data-attributes as selectors:
>
> ```jsx
> // ButtonGroup.js
> const ButtonGroup = styled.div.attrs({
>   'data-id': 'ButtonGroup'
> })`
>   padding: 16px;
>   border: 1px solid;
> `;
> ```
>
> ```jsx
> // Button.js
> const Button = styled.button`
>   border-radius: 16px;
>
>   [data-id=ButtonGroup] & {
>     border-radius: 0px;
>   }
> `;
> ```
>
> We haven't seen [the “attrs” API](https://styled-components.com/docs/api#attrs), but it's a way to associate specific HTML attributes with the element. This means that whenever we render a `<ButtonGroup>`, we'll wind up with `<div className="abc123" data-id="ButtonGroup">`.
>
> **Here's my problem with this approach:** A developer might change the `data-id` inside `ButtonGroup.js` and not realize that they've accidentally broken the styles in `Button.js`! There's an implicit dependency between these two files.
>
> With the “inversion of control” technique, this relationship is explicit. `Button.js` would import `ButtonGroup`. It's a much harder link to accidentally break (if someone deletes `ButtonGroup.js`, we'll even get a build error, because the import will fail!).
>
> For this reason, I don't recommend this approach for most use cases, but wanted to include it for advanced users looking to optimize very-large applications.

## The right tool for the job

styled-components provides many different tools, and developing an intuition for which to use when is the work of many years. Hopefully this summary has helped set you on the right track, but ultimately this is the kind of thing that comes with practice. Don't worry if you don't feel like you have a handle on it yet!

For those who aren't using styled-components outside of this course, spend a few moments considering how these alternatives relate to your tool of choice. How might you simulate each of these alternatives in your current stack, to achieve similar tradeoffs?

Taking it back to where we started, our goal is to understand which styles affect which elements, and ultimately, the ideas in this module are all in service of that goal.
