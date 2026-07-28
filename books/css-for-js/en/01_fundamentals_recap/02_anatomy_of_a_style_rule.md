# Anatomy of a Style Rule

Here's a sort of "Hello World" CSS snippet:

```css
.error-text {
  color: red;
}
```

This rule selects elements whose class is `error-text` and sets their text color to red. The same small example also introduces the terminology used in specifications, documentation, and DevTools.

In the example above:

- `.error-text` is the **selector**. It identifies the elements this rule applies to.
- Everything between `{` and `}` is the **declaration block**.
- `color: red` is a **declaration**.
- `color` is the **property**, and `red` is its **value**.

A style rule combines a selector with a declaration block. A declaration always uses the `property: value` form and ends with a semicolon. Keeping these terms straight makes browser documentation and debugging tools much easier to follow.
