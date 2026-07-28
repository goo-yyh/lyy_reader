# Forwarding Refs

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/04-forwarding-refs

## (Optional lesson)

In the previous module, we saw how to [focus an input on mount using refs](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount).

In React 18 and earlier, this technique worked great when everything was contained within the same component, but it stopped working when multiple components became involved. If we wanted to pass a ref down to a child component, we had to jump through an annoying hoop, the “forwardRef” API.

Starting in React 19, however, this is no longer required! Refs can be passed down to children, just like any other prop.

**This lesson was created before React 19 was released.** In order to showcase the problem being described, I’ve “downgraded” the playground to use React 18.

**Feel free to skip this lesson.** Unless you’re maintaining an older application that uses React 18 or earlier, you won’t really get any benefit out of this lesson, and the exercises that follow.
