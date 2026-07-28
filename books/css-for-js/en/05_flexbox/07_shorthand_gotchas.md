# Shorthand Gotchas

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/07-shorthand-gotcha

There is a *really common* gotcha when it comes to using the `flex` shorthand. I've been bitten by it countless times.

Let's explore in this video:

> Video skipped.

To summarize: when we use the `flex` shorthand, we set `flex-basis` to `0`, and *this value will override any `width` you set*. In other words, `width` has no effect in this snippet (when used inside a `flex-direction: row` container):

```css
.item {
  flex: 1;
  width: 200px;
}
```

To prevent this unwanted surprise, we should instead use `flex-basis`. And if you need to set either `flex-grow` or `flex-shrink`, you should use the shorthand:

```css
.item {
  flex: 1 1 200px;
}
```
