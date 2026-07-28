# Action-Driven Animation

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/10-action-driven-animation

When most of us think about animations, we think in terms of *states*: The modal is either open (`opacity: 1`) or closed (`opacity: 0`). We use CSS transitions to animate the changes in state.

The trouble with this way of thinking is that it doesn't distinguish between **actions**. The transition for *opening* the modal is the same as it would be when *closing* the modal, since both actions are transitioning between the same 2 states. But is that really ideal?

Here's the modal demo we saw earlier, but with some new controls. Try playing with different settings for enter and exit transitions:

Open Modal

# Hello World

This is a modal!

Enter Duration

Enter Timing Function

linear

ease

ease-in

ease-out

ease-in-out

ease

Exit Duration

Exit Timing Function

linear

ease

ease-in

ease-out

ease-in-out

ease

> My preferred settings
>
> There are no right/wrong answers for which values to pick, but I do have a personal preference.
>
> After you've experimented with the options, expand to show which values I picked and why:
>

>
> - Enter duration:
>
>   500ms
> - Enter timing function:
>
>   ease-out
> - Exit duration:
>
>   250ms
> - Exit timing function:
>
>   ease-in
>
> I kept the same 500ms duration for the enter animation, since that value feels "just right", but I shortened the exit animation to 250ms. The user has dismissed the modal, and they want to get back to what they were doing! I prefer quick exit values so that the element gets out of their way.
>
> For the timing functions, I chose `ease-out` for the enter, so that it slows to a stop in front of the user. And for the exit, I picked the opposite, so that it speeds up as it exits.

How do we create transitions based on actions? Unfortunately, it's not always so straightforward.

If the animation is based on a pseudo-selector like `:hover`, we can do it by using different `transition` values:

When the mouse is resting atop the element, the `:hover` declarations apply, and so the enter animation will be given `transition: transform 150ms`. The moment the mouse leaves the element, though, it falls back to the default `transition: transform 500ms`, and uses that transition for the exit animation.

> Quick vs. slow values
>
> In the modal example earlier, the enter animation was a typical speed, and the exit animation was much quicker.
>
> In this button example, though, it's switched: the enter animation is quick, and the exit animation is slow.
>
> Why is that?
>

>
> The modal animation is a "transition" type of animation, according to our 5 categories. When the user is done with the modal, they need to transition to a different page, and that transition is a blocking process; they can't do anything until the animation is completed. For that reason, I want it to happen quickly.
>
> In the case of this button animation, though, it's a "feedback" type of animation. They aren't blocked from continuing until the button shrinks back to its regular size, so we don't have the same concern.
>
> But why change the values? I like when buttons jump up to attention quickly, like they're eager to be clicked on. For the exit animation, though, the user's attention is likely elsewhere, so I want it to be more subtle so that it fades into the background.
>
> None of this is set in stone; feel free to use different values! This is just my own set of principles.

So we've seen how to set custom transitions based on CSS pseudo-selectors like `:hover`. But how do we do this in other situations? Like the modal example?

We'll need to use JavaScript to change the duration dynamically. Here's an example using React:

```jsx
const ENTER_DURATION = '500ms';
const EXIT_DURATION = '250ms';
const ENTER_EASE = 'ease-out';
const EXIT_EASE = 'ease-in';

function Modal({ isOpen, children }) {
  return (
    <Wrapper
      style={{
        '--transition-duration': isOpen
          ? ENTER_DURATION
          : EXIT_DURATION,
        '--timing-function': isOpen
          ? ENTER_EASE
          : EXIT_EASE,
      }}
    >
      <DialogContent>
        {children}
      </DialogContent>
    </Wrapper>
  )
}

const Wrapper = styled(DialogOverlay)`
  transition:
    transform var(--transition-duration) var(--timing-function);
`;
```

This is a quick sketch that leaves out lots of detail — you can also [check out a full, live example](https://courses.joshwcomeau.com/playground/modal-transitions).

To learn more about action-driven animation, I *highly* recommend checking out Tobias Ahlin's blog post on the subject, [Meaningful Motion with Action-Driven Animation](https://tobiasahlin.com/blog/meaningful-motion-w-action-driven-animation/). It includes a ton of examples of action-driven animation.
