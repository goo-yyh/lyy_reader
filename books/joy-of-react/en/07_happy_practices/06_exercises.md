# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/03.01-deriving-exercises

## Compose Tweet

In older versions of Twitter, a number showed you how many characters you had left to use in your message:

![Screenshot of the old Twitter UI, showing 130 characters left after the user has written 10 characters](../../images/07_happy_practices_06_01_screenshot_of_the_old_twitter_ui_showing_130_characters_left_after_the_user_has.png)

In the playground below, we've recreated this UI, but our implementation isn't as nice as it could be. Your job is to refactor this code, to improve it.

**Acceptance Criteria:**

- The number of characters remaining should be derived from the
  
  message
  
  state, not stored in a state variable.
- No effects should be used.
  
  - Bonus question:
    
    Can you think of any reasons why an effect is not the right tool for this problem?

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
>
> import VisuallyHidden from './VisuallyHidden';
> import styles from './ComposeTweet.module.css';
>
> function ComposeTweet({ maxChars, handleSubmit }) {
>   const [message, setMessage] = React.useState('');
>   const id = React.useId();
>
>   const charsRemaining = maxChars - message.length;
>
>   return (
>     <form
>       className={styles.wrapper}
>       onSubmit={(event) => {
>         event.preventDefault();
>         handleSubmit(message);
>         setMessage('');
>       }}
>     >
>       <div className={styles.header}>
>         <label htmlFor={id}>Compose Tweet:</label>
>         <span
>           className={styles.count}
>           style={{ color: getCharacterColor(charsRemaining) }}
>         >
>           <VisuallyHidden>Characters remaining: </VisuallyHidden>
>           {charsRemaining}
>         </span>
>       </div>
>
>       <textarea
>         id={id}
>         className={styles.textarea}
>         placeholder="What's happening?"
>         required={true}
>         value={message}
>         onChange={(event) => {
>           setMessage(event.target.value);
>         }}
>       />
>
>       <div className={styles.footer}>
>         <button
>           className={styles.tweetBtn}
>           onClick={(ev) => {
>             ev.preventDefault();
>             setMessage('');
>           }}
>         >
>           Clear
>         </button>
>         <button className={styles.tweetBtn}>Tweet</button>
>       </div>
>     </form>
>   );
> }
>
> function getCharacterColor(charsRemaining) {
>   if (charsRemaining < 0) {
>     return 'hsl(0deg 100% 50%)';
>   } else if (charsRemaining < 15) {
>     return 'hsl(30deg 80% 40%)';
>   } else {
>     return 'black';
>   }
> }
>
> export default ComposeTweet;
> ```
>
> The `useEffect` hook is not the right solution here for two reasons:
>
> 1. It makes the code more complicated than it has to be.
> 2. It triggers a
>
>   double render
>
>   . Every time the
>
>   message
>
>   state variable changes, React re-renders the entire component,
>
>   then
>
>   it runs the effect,
>
>   then
>
>   it re-renders it again. We're doing 2x more work than we have to.
