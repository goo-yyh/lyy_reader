# Escape Hatches

Source: https://courses.joshwcomeau.com/css-for-js/03-components/14-escape-hatches

So far, we've been operating under the assumption that our components are 100% well-suited for every situation that requires them. Unfortunately, things aren't usually so neat and tidy.

No matter how much preparation we do, we will always discover additional needs once we start using the component in our application. Sometimes, it's a matter of updating the standard to include an additional tweakable parameter. Other times, a special situation will call for special one-off handling.

In this lesson, we'll look at a few common scenarios to see which approach makes the most sense. We'll also learn how to build escape hatches into our components, to allow for specialized tweaks.

## A new variant

Let's imagine that we're working on a brand new feature: users can delete their accounts from our app.

We add a confirmation prompt, and realize that our button is missing something:

![A prompt using our button component, except it's red!](../../images/04_modern_component_architecture_15_01_a_prompt_using_our_button_component_except_it_s_red.png)

We really want this button to be red, to emphasize the gravity of this action… but our component only comes in a standard blue color.

![The figma specification for our Button component](../../images/04_modern_component_architecture_15_02_the_figma_specification_for_our_button_component.png)

There are many ways we could handle this situation, and to determine which path makes the most sense, I like to ask a question: is this tweak something we'll plausibly need to do again?

We can't predict the future, but we can make educated guesses. In this case, I imagine that we may want to add additional destructive actions to our application!

In fact, it's quite common for component libraries to include color variants for different statuses:

- “info” is usually a calm blue
- ”success” is usually green
- “alert” is usually orange or yellow
- “danger” is usually red

Adding all 4 at this point would be overkill, but I would update our component to take a new `mood` prop:

```jsx
<Button
  mood="danger" // 'default' or 'danger'
/>
```

We've codified this behaviour so that it's there when we need it next time. It's important that we're always refining our components, to make sure they match the needs of our team!

That said, **each added prop carries a significant and exponential cost in terms of complexity**. We don't want to add new props whenever a new customization is needed! Let's look at some other options.

> Color-blindness
>
> Approximately 5-10% of people around the world aren't able to see the full spectrum of color.
>
> Most commonly, folks aren't able to distinguish between red and green*.
>
> It's important to keep in mind whenever we work with color. We should never rely exclusively on color to communicate an idea, it should always be used to emphasize.
>
> In this example, we're alright, since the primary signal is the text “DELETE”, and the red color is used for emphasis.
>
> We'll learn more about this in [Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.01-color-accessibility#color-blindness).

## Composition

Let's imagine another scenario: the marketing team is building a "spooky" landing page for Halloween, and they want to be able to create an orange button with a different font:

![A “Spooky” button with orange and black colors and a wet dripping font](../../images/04_modern_component_architecture_15_03_a_spooky_button_with_orange_and_black_colors_and_a_wet_dripping_font.png)

How might you allow for this new styling?

One approach could be to add a new `mood`, `spooky`. I don't love this idea, though, for a few reasons:

1. It adds significant complexity to our code: this new mood would tweak background color, text color, and font family.
2. This Halloween landing page sounds like a one-off, and not something we'll need to use again and again.
3. It doesn't really scale. What happens when the marketing team decides they want a “Christmas” mood, with animated candy canes? Our poor button is going to get more and more overloaded.

Instead, I prefer to use composition. Here's how I'd do it:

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

We build a one-off component that *composes* our base Button component.

But hold on—The `Button` component we're importing isn't a styled-component, it's a custom component we created ourselves! Can we compose *custom components too*?

We can, though it does require a change:

```jsx
const Button = ({ variant, size, children, className }) => {
  const styles = SIZES[size];

  let Component;
  if (variant === "fill") {
    Component = FillButton;
  } else if (variant === "outline") {
    Component = OutlineButton;
  } else if (variant === "ghost") {
    Component = GhostButton;
  } else {
    throw new Error(`Unrecognized Button variant: ${variant}`);
  }

  return (
    <Component style={styles} className={className}>
      {children}
    </Component>
  );
};
```

The difference: we added a `className` prop to our component, and passed it along to the rendered `<Component>`.

To understand why this works, let's consider what happens when we try to *use* our new `SpookyButton` component:

```jsx
function HalloweenPage() {
  return (
    <SpookyButton variant="fill">
      Sign up… if you dare!
    </SpookyButton>
  );
}
```

`SpookyButton` is a styled-component, so it will extract the declarations into a class, append that class to the `<head>`, and *apply that class to the element*.

`<Button>` will be given the class name that styled-components generates, and it will be added to the rendered `<Component>`. Our final markup will look like this:

```html
<button class="base-abc123 fill-def456 spooky-ghi789">
  Sign up… if you dare!
</button>
```

styled-components will apply the classes in order, so that the “spooky” styles will *overwrite* the “fill” button styles, which in turn overwrite the “base” styles.

This is a really powerful idea, but like everything, there are tradeoffs. The downside is that it *does* spread our styles around a bit.

The good news is that there are no mysteries. When we look at `SpookyButton`'s definition, we see that it builds upon the `Button` styles, so we have a trail of breadcrumbs we can follow to see all of the styles. But it's additional friction.

That said, it's way better than the alternative in this case: We could keep them all in 1 place, but then that place would be *really cluttered*. A typical large app will have too many one-off button styles to fit comfortably in 1 place; it's better to spread it out a little bit, so that one-off buttons can be viewed in isolation (and a developer trying to understand the common case isn't burdened with all the exceptions!)

## Escape hatches

Essentially what we've done, by forwarding `className`, is we've given ourselves an escape hatch.

Escape hatches are tools that allow us to break free of the constraints that normally serve us well. For example, React will automatically sanitize all children, but if you want to apply direct HTML, you can do so with this escape hatch:

```jsx
<div
  dangerouslySetInnerHTML={{
    __html: 'First &middot; Second'
  }}
/>;
```

You might look at that and say "huh, that seems unnecessarily complicated".

The same result could be accomplished with a lower-friction API:

```jsx
<div rawHtml="First &middot; Second" />
```

The React team *intentionally adds friction* because they want it to be clear that this is an escape hatch to be used in exceptional circumstances, not something you should reach for every day.

I like to follow a similar motto when it comes to building reusable components: **it should be easy to follow the convention, and hard (but possible!) to break free of it**.

Earlier, when we added a `mood` prop, we decided that it should be a part of the API, and we made it *very easy* to change the background color:

```jsx
<Button mood="danger">Confirm</Button>
```

For one-off components, though, the developer will need to go through a higher-friction process:

```jsx
import Button from './Button';

const SpookyButton = styled(Button)`
  font-family: 'Spooky Halloween Font';
  background-color: orange;
  color: black;
`;

export default SpookyButton
```

This will encourage us to use conventions when possible, but it gives us an escape hatch we can use to create special variants. In my opinion, it's the perfect level of flexibility.

Some folks disagree. They say that the point of a component library is to enforce a consistent style, and by incorporating an escape hatch, it becomes possible to change *any* CSS. It's too much power.

My rebuttal is that the world is messy, and we will need to break with convention sometimes. Designs call for exceptions. If the component can't flex, we'll need to build a new one from scratch. And the end result will be an even-less-consistent user interface.

This framework — easy to follow the convention, possible to break free of it — has served me really well over the years.
