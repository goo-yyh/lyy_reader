# Orchestration

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/11-orchestration

In the last lesson, we saw how we can improve a modal animation by differentiating between enter and exit actions.

We can improve that animation even more by *sequencing it*.

Take another look at this animation:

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

ease-out

Exit Duration

Exit Timing Function

linear

ease

ease-in

ease-out

ease-in-out

ease-in

It looks OK, but it feels a bit mechanical, a bit stilted. We can vastly improve this animation by *orchestrating* the different elements:

Instead of everything happening all at once, the individual elements are staggered:

- The backdrop starts fading in right away, and lasts a long time (1000ms).
- The modal waits for 250ms, and then slides in over 400ms
- The close button is now hidden by default, and is given its own unique transition. It starts animating after 600ms, and lasts 250ms.

We can visualize this on a timeline, showing when each element starts and finishes. Here's the enter animation:

![A timeline showing the 3 moving elements, and when they start/stop](../../images/09_animations_12_01_a_timeline_showing_the_3_moving_elements_and_when_they_start_stop.svg)

And here's the sequence for the exit animation:

![A timeline showing the 3 moving elements, and when they start/stop](../../images/09_animations_12_02_a_timeline_showing_the_3_moving_elements_and_when_they_start_stop.svg)

It may seem like overkill, but this level of attention-to-detail is key for creating next-level animations. This is the secret sauce.

Companies like Apple understand this. Their animations have *so many little orchestrated details*. As an example, here's what happens when you focus the search bar on [apple.com](https://www.apple.com/ca/mac/):

Here's a list of the details I've spotted:

1. A backdrop fades in
2. The header navigation fades out, staggering outwards from the icon that was clicked
3. A dropdown fades in
4. The dropdown items slide in, separately, once the dropdown is visible
5. The search input and close button slide in, above the dropdown

## Implementing orchestration

So, how do we take advantage of orchestration? With a lot of ternaries. 😬

Here's a high-level sketch of our sequenced modal animation, using React:

```jsx
function Modal({ isOpen, handleDismiss, children }) {
  return (
    <Wrapper>
      <Backdrop
        style={{
          opacity: isOpen ? 0.75 : 0,
          transition: 'opacity',
          transitionDuration: isOpen
            ? '1000ms'
            : '500ms',
          transitionDelay: isOpen
            ? '0ms'
            : '100ms',
          transitionTimingFunction: isOpen
            ? 'ease-out'
            : 'ease-in',
        }}
        onClick={handleDismiss}
      />
      <DialogContent
        style={{
          transform: isOpen
            ? 'translateY(0vh)'
            : 'translateY(100vh)',
          transition: 'transform',
          transitionDuration: isOpen
            ? '400ms'
            : '250ms',
          transitionDelay: isOpen
            ? '250ms'
            : '0ms',
          transitionTimingFunction: isOpen
            ? 'ease-out'
            : 'ease-in',
        }}
      >
        <ButtonWrapper>
          <CloseButton
            onClick={handleDismiss}
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen
                ? 'translateY(0)'
                : 'translateY(25%)',
              transition: 'opacity, transform',
              transitionDuration: '250ms',
              transitionDelay: isOpen ? '600ms' : '0ms',
            }}
          />
        </ButtonWrapper>
        {children}
      </DialogContent>
    </Wrapper>
  )
}
```

Because we want separate enter/exit animations, we need to set different values for a bunch of stuff based on whether `isOpen` is set to true.

There's no denying it: this stuff can get messy. When I have this many properties, I like to tuck them into a helper function, so that the animation settings don't get in the way of understanding the overall structure / business logic:

```jsx
function Modal({ isOpen, handleDismiss, children }) {
  const {
    backdropStyles,
    modalStyles,
    closeButtonStyles
  } = getTransitionStyles(isOpen);

  return (
    <Wrapper>
      <Backdrop
        style={{
          opacity: isOpen ? 0.75 : 0,
          ...backdropStyles,
        }}
        onClick={handleDismiss}
      />
      <DialogContent
        style={{
          transform: isOpen
            ? 'translateY(0vh)'
            : 'translateY(100vh)',
          ...modalStyles,
        }}
      >
        <ButtonWrapper>
          <CloseButton
            onClick={handleDismiss}
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen
                ? 'translateY(0)'
                : 'translateY(25%)',
              ...closeButtonStyles,
            }}
          />
        </ButtonWrapper>
        {children}
      </DialogContent>
    </Wrapper>
  );
}

function getTransitionStyles(isOpen) {
  /* Return 3 objects, one for each animated element */
}
```

I've omitted the contents of that `getTransitionStyles` function for brevity. [View the complete, live demo](https://courses.joshwcomeau.com/playground/modal-orchestrations).

It's beyond the scope of this course, but animation libraries like [React Spring](https://react-spring.io/) and [GSAP](https://greensock.com/gsap/) can also make it easier to coordinate multiple moving elements.

> The transitionEnd event
>
> Another way to manage orchestration is to use the `transitionEnd` event.
>
> We can bind event listeners to it like any other event:
>
> ```js
> element.addEventListener('onTransitionEnd', () => {
>   // Whenever a transition completes on the target element,
>   // this function will be called.
> });
> ```
>
> Instead of fiddling with delays, we instruct one animation to start the moment another one ends. This can clean up our code, and make it easier to reason about the relationship between elements.
>
> The drawback is that it's less flexible. I don't always want to wait for one element to stop moving before another one starts! In the example above, our modal starts sliding up while the backdrop is still fading in. There's no way to do this with `transitionEnd`.
>
> If you're interested in developing your animation skillset, it's worth having this tool in your toolbelt, but it certainly can't replace transition delays.
