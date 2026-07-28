# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/02.02-event-exercises

## Click the ball

Let's build a simple game!

In the playground below, a ball moves around randomly. The goal of the game is to click the ball. We want to show an alert when the ball is successfully clicked:

We can use `window.alert()` to show the message.

**Acceptance Criteria:**

- When the user clicks the ball, a winning message should be shown.
- You should handle “click” events specifically, as this event is triggered on click, on tap, and even when the user focuses the element with the keyboard and hits the “Enter” key.
  
  - If you don't use a pointer device, you can use the keyboard method to test your code.

**NOTE: If you find the ball movement distracting, you can disable it.** Pop over to the *CSS* tab and comment out the first chunk of CSS.

> Not seeing the ball moving?
>
> If the pink ball isn't moving around for you, it's likely that you've ticked the “reduce motion” checkbox in your operating system's accessibility settings.
>
> Fortunately, the motion isn't actually required for you to solve this exercise. Feel free to leave motion disabled!
>
> We'll learn more about motion accessibility [towards the end of the course](https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/05-accessibility).

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> function ClickBallGame() {
>   function handleClick() {
>     window.alert('You win!');
>   }
>
>   return (
>     <div className="wrapper">
>       <button
>         className="ball"
>         onClick={handleClick}
>       >
>         <VisuallyHidden>
>           Ball
>         </VisuallyHidden>
>       </button>
>     </div>
>   );
> }
>
> export default ClickBallGame;
> ```
