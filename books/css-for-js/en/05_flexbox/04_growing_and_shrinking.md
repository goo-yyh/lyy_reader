# Growing and Shrinking

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/04-grow-shrink-basis

> Video skipped.

Here's the demo unit from the video:

Hello World!

Each item

now contains

several words.

Primary axis

Cross axis

flex-direction: row

flex-direction: column

flex-direction: row

Show axis labels

justify-content: flex-start

justify-content: flex-end

justify-content: center

justify-content: space-between

justify-content: space-around

justify-content: space-evenly

justify-content: flex-start

align-items: stretch

align-items: flex-start

align-items: flex-end

align-items: center

align-items: baseline

align-items: stretch

To keep things straightforward, these demo units don't have controls for every possible Flex property, but you can follow my example in the video and tweak additional properties using the browser devtools!

## Takeaways

- There are two important sizes when dealing with Flexbox: the
  
  minimum content size
  
  , and the
  
  hypothetical size
  
  .
- The minimum content size is the smallest an item can get without its contents overflowing.
- Setting
  
  width
  
  in a flex row (or
  
  height
  
  in a flex column) sets the
  
  hypothetical
  
  size. It isn't a guarantee, it's a suggestion.
- flex-basis
  
  has the same effect as
  
  width
  
  in a flex row (
  
  height
  
  in a column). You can use them interchangeably, but
  
  flex-basis
  
  will win if there's a conflict.
- flex-grow
  
  will allow a child to consume any excess space in the container. It has no effect if there isn't any excess space.
- flex-shrink
  
  will pick which item to consume space from, if the container is too small. It has no effect if there
  
  is
  
  any excess space.
- flex-shrink
  
  can't shrink an item below its minimum content size.

This is *a lot* of takeaways, so don't feel bad if it's hard to remember them all! Feel free to revisit this video as-needed to get a refresher.

**Correction:** There is one more difference between `width` and `flex-basis`: `flex-basis` can't scale an element below its minimum content size, but `width` can. Consider this example:

```html
<style>
  .row {
    display: flex;
  }
  p {
    /* Try changing this to 'width': */
    width: 20px;
    border:2px solid hotpink;
  }
</style>

<div class="row">
  <p>The word “enormousness” is itself an enormous word.</p>
</div>
```

Both `width` and `flex-basis` will change the *hypothetical* size of an element, but `width` can set that value below the minimum content size. `flex-basis` can't.

## Ratios

When we use `flex-grow` and `flex-shrink`, we use unitless values like `1` or `10`. What do these numbers signify?

They represent *a ratio of the available space*.

Let's say we have the following markup:

```html
<style>
  .row {
    display: flex;
  }

  nav, aside {
    flex-grow: 1;
  }

  main {
    flex-grow: 3;
  }
</style>

<div class="row">
  <nav></nav>
  <main></main>
  <aside></aside>
</div>
```

We want the `main` element to consume *3 times* as much space as `nav` or `aside`. It gets 3 "units" of space, whereas `nav` and `aside` only get 1 unit.

To find out the actual percentage, add all the numbers together. In this example, there are 5 units total (1 + 3 + 1). That means that `nav` and `aside` each get 20% of the total space (1 / 5), whereas `main` gets 60% (3 / 5).

Similarly, `flex-shrink` is also based on the ratios between elements. An element with `flex-shrink: 3` will shrink 3x faster than an element with `flex-shrink: 1` (though `flex-shrink` also takes the element's size into consideration).

## Exercises

### Sidebar

Let's build a common web layout: A main content area with a navigation sidebar.

We want to *prioritize the main content area* by keeping it as large as possible once the viewport shrinks.

```html
<style>
  section {
    display: flex;
  }
  
  nav {
    width: 220px;
  }

  nav, main {
    padding: 16px;
    border: 2px solid;
  }

  main {
    flex-grow: 1;
  }
</style>

<section>
  <nav>
    <h2>Navigation</h2>
    <ul>
      <li>Home</li>
      <li>Shop</li>
      <li>Contact</li>
    </ul>
  </nav>
  <main>
    <h1>Welcome to ThingStore</h1>
    <p>
      Please enjoy your time shopping!
    </p>
  </main>
</section>
```

**Solution:**

> Video skipped.

### Alert

Let's suppose we're building an `Alert` component for our component library:

![](../../images/05_flexbox_04_01_flex_grow_shrink_ex2_wide.png)

Everything looks great when the element has some breathing room, but things take a turn when there isn't enough space for the heading:

![](../../images/05_flexbox_04_02_flex_grow_shrink_ex2_before.png)

Specifically, there are two issues we want to fix:

1. The icon gets squashed, becoming an oval.
2. The icon gets center-aligned instead of sticking near the top.

Update the code so that it appears like this on smaller sizes:

![](../../images/05_flexbox_04_03_flex_grow_shrink_ex2_narrow.png)

```html
import styled from 'styled-components';
import { Check } from 'react-feather';

function Alert({ children }) {
  return (
    <Wrapper>
      <IconWrapper>
        <Check />
      </IconWrapper>
      <Heading>{children}</Heading>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  box-shadow: 0px 2px 20px hsl(0deg 0% 0% / 0.35);
  border-radius: 4px;
  padding: 8px;
`;

const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: forestgreen;
  color: white;
  border-radius: 50%;
  margin-right: 8px;
  flex-shrink: 0;
  align-self: flex-start;
`;

const Heading = styled.div`
  flex-grow: 1;
`;

const App = () => (
  <Alert>
    Thanks for participating in our survey!
  </Alert>
);

export default App;
```

**Solution:**

> Video skipped.

> An alternative solution
>
> Instead of setting `flex-shrink: 0`, we can also solve this problem by changing `width` to `min-width`:
>
> ```js
> const IconWrapper = styled.div`
>   min-width: 40px;
>   height: 40px;
>   display: flex;
>   justify-content: center;
>   align-items: center;
>   background: forestgreen;
>   color: white;
>   border-radius: 50%;
>   margin-right: 8px;
> `;
> ```
>
> This solves the problem, and for many developers it feels more intuitive / simpler, but I'd actually argue that **it's a *less* direct way of solving the problem.**
>
> Our icon gets squashed thanks to the Flexbox shrinking algorithm, and we want to prevent that behaviour. Setting `flex-shrink: 0` essentially says "Hey, I don't want this fella to shrink!".
>
> **I think there's a risk here of confusing “simple” for “familiar”.** When I was first getting acquainted with `flex-shrink`, I had already had *years* of experience using `min-width`, and so it seemed to me like `flex-shrink: 0` was an over-engineered solution. But as I've gotten more comfortable with the Flexbox algorithm, it actually feels *more* straightforward to me to use flex-shrink in this situation.
>
> I'd say once you reach the point where both approaches feel intuitive, you should use whichever you prefer. They both work, after all! But *if* the `flex-shrink` approach feels more complicated, I'd encourage you to keep practicing with it, and build that muscle!
