# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/08.01-lift-exercises

## Toonie Clicker

“Cookie Clicker” is a casual web-based game. You click a big cookie to earn points, and then use those points to buy items that click the cookie for you.

In this exercise, we'll build a simple version of the game. Instead of a cookie, we'll use a Canadian toonie.

**Acceptance Criteria:**

- “Your coin balance”, at the bottom of the page, should update to show the value of
  
  numOfCoins
  
  .
- Clicking the coin should increment this value by 2 (since it's a $2 coin).

**Solution:**

> Video skipped.

> Solution code
>

>
> Because this solution involves multiple files, the solution is shown in a complete playground, rather than as a static code snippet:

> Calling state-setters with a callback function
>
> If you have some previous React experience, you might be wondering why we haven't talked about the *callback form* for state-setter functions:
>
> ```jsx
> setNumOfCoins((currentValue) => {
>   return currentValue + 2;
> });
> ```
>
> This is something we'll cover in depth later in this course, including why this secondary form exists and when you should use it. For now, I think it'll be easier if we pretend that this option doesn't exist. 😄
