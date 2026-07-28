# Designing Animations

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/09-animation-design

As developers, our job is generally focused on *implementation*; a product/design team gives us designs, and we bring them to life.

In my experience, however, most teams don't have a motion designer on them. And the standard design tools—things like Figma, Sketch, Illustrator—don't really support animations.*

This is really unfortunate, because animation is a critical part of the user experience, and it's *hard to get right*. We've all had the experience of being annoyed by an aggressive or out-of-place animation.

This course isn't about motion design, so we won't go too deep, but I wanted to provide some high-level tips to make it easier to design animations.

## Types of animation

In her amazing book [“Animation At Work”](https://abookapart.com/products/animation-at-work), author Rachel Nabors describes 5 common categories of animation:

1. Transitions
  
  change the content on the page in a significant way, like moving from one page to another, a modal opening or closing, or a multi-step wizard moving to the next step.
2. Supplements
  
  add or remove information from the page, without changing their "location" or task. For example, a notification might pop up in the corner.
3. Feedback
  
  helps the user understand how the application has responded to user input. For example, an error message appearing when submitting a form, or a button sliding down on click to indicate that it's being depressed.
4. Demonstrations
  
  are used for education, a way of showing the user how something works. Many of the animations on this platform, like the visualizations in
  
  the “Rules of Margin Collapse” lesson
  
  , fit into this category.
5. Decorations
  
  are aesthetic and don't affect the information on the page. For example, confetti to celebrate a piece of good news being delivered to the user.

Of these categories, decorations are often dismissed as frivolous. And they certainly can be! But I'm of the view that each of these categories is valid and valuable. The important thing is that you understand *why* you're adding animation: which of these categories does it fit into? How does it help the user?

Every animation we add should have a purpose behind it. We shouldn't add animation just to be fancy. Animation can make a product feel more polished, but only when it's thoughtful, and it's clear to the user why it exists.

> Realism
>
> Earlier, we talked about how things in the natural world don't teleport, and how animation can make our products feel more "real" by simulating how things move in reality. How does this fit in with the categories?
>
> I'd say that "realism" animations are a subset of #3, feedback. They show the user how the application responds to input, whether that's clicking, hovering, scrolling…

## Animation duration

When creating animations in CSS, we need to specify a duration in milliseconds. So how long should they be?

Let's do some experimentation to figure that out. Play with different durations for the following animation:

Open Modal

# Hello World

This is a modal!

Transition Duration

If we pick a very-quick value (say, around 200ms), the motion is disorienting. Too much is happening too fast.

If we pick a very-slow value, though, it feels like it takes too long. Imagine if this is something the user has to do 10 times a day; how long do you think it'll take for this animation to become annoying?

In this example, I think **500ms** is a decent compromise.

Let's try another example:

I'm a button!

Transition Speed

In this example, the motion is much more subtle. We can get away with much quicker values; I'd probably pick a value around **200ms**.

The generally-acceptable range of durations is from **200ms to 500ms**. There are definitely exceptions, but I'd say that 80%+ of my animations fit within that range.

> Adaptive animations
>
> Sometimes, I'll have a wonderful idea for a whimsical animation, something that delights the user the first time they see it.
>
> For example, years ago I created a generative art machine. Here's the loading animation:
>
> I want users to see this animation, so I break a cardinal rule: this spinner will show for *at least* 4 seconds, even if the content loads quicker! 😱
>
> But here's the thing: **after they've seen it a couple times, the behaviour changes.** I disable the 4-second minimum, and the content loads the instant it's ready.
>
> This trick is done all the time in video games! The first time you fight the boss, you're treated to a dazzling 10-second cutscene. On subsequent attempts, it skips right to the action.
>
> How do we update our animations to change depending on how often they've been seen? We'll need to use some JavaScript and localStorage. Here's an example, using React:
>

>
> ```jsx
> function App() {
>   const [hasTimeElapsed, setHasTimeElapsed] = React.useState(false);
>   const [hasLoadedComponent, setHasLoadedComponent] = React.useState(false);
>   const lazyComponent = React.useRef(null);
>
>   // On mount, start async-loading the main component.
>   // Depending on your tool, this might look different (eg. in
>   // Next, you can use the next/dynamic package).
>   React.useEffect(() => {
>     import('../../components/Something').then(Component => {
>       lazyComponent.current = Component.default;
>       setHasLoadedComponent(true);
>     });
>   }, []);
>
>   const numOfVisits = getNumberOfVisits();
>   const amountOfTimeToWait = numOfVisits > 3 ? 1 : 4000;
>
>   // `useTimeout` is a React-friendly hook that uses `setTimeout`
>   // See link under this snippet for the code
>   useTimeout(() => {
>     setHasTimeElapsed(true);
>     markNewVisit();
>   }, amountOfTimeToWait);
>
>   const showLoading = !hasTimeElapsed || !hasLoadedComponent;
>
>   if (showLoading) {
>     return <FancySpinner />;
>   }
>
>   const Component = lazyComponent.current;
>   return <Component />;
> }
>
> const getNumberOfVisits = () => {
>   if (typeof window === 'undefined') {
>     return 0;
>   }
>
>   let numOfVisits = window.localStorage.getItem('num-of-visits');
>
>   if (numOfVisits === undefined || numOfVisits === null) {
>     numOfVisits = 0;
>   }
>
>   return Number(numOfVisits);
> };
>
> const markVisit = () => {
>   const numOfVisits = getNumberOfVisits();
>
>   window.localStorage.setItem('num-of-visits', numOfVisits + 1);
> };
> ```
>
> You can view the code for the `useTimeout` hook [on my blog](https://joshwcomeau.com/snippets/react-hooks/use-timeout/).

## Additional reading

We've only scratched the surface of animation and motion design!

Here are some resources to keep going, if you're interested in this subject:

- Animation At Work
  
  by Rachel Nabors. It's an incredibly helpful resource for understanding the "why" around animation.
- Improving the Payment Experience With Animations
  
  , a fantastic article written by Stripe designer Michaël Villar about the Stripe Checkout animations.
