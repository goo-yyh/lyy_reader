# Exercises

## Toonie Clicker

“Cookie Clicker” is a casual web-based game. You click a big cookie to earn points, and then use those points to buy items that click the cookie for you.

In this exercise, we'll build a simple version of the game. Instead of a cookie, we'll use a Canadian toonie.

**Acceptance Criteria:**

- “Your coin balance”, at the bottom of the page, should update to show the value of numOfCoins.
- Clicking the coin should increment this value by 2 (since it's a $2 coin).

**Implementation outline:**

This exercise spans multiple components. Keep `numOfCoins` in their nearest common parent, pass the current value to the balance display, and pass an event handler to the coin button. The handler updates the shared state, so both components receive consistent data on the next render.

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
> This functional form calculates the next value from React's latest pending value. It is the safest form when the next state depends on the previous state, especially when multiple updates may be queued:
>
> ```jsx
> setNumOfCoins((currentValue) => currentValue + 2);
> ```
