# Deriving a Fluid Type Formula

A fluid formula can be derived from two design points:

- at viewport width `20rem`, the heading should be `2rem`;
- at viewport width `80rem`, the heading should be `4rem`.

Treat the preferred size as a line:

```text
font size = intercept + slope × viewport width
```

## Step 1: Calculate the slope

```text
slope = (4rem - 2rem) / (80rem - 20rem)
      = 2 / 60
      = 0.033333
```

Because `1vw` is 1% of the viewport width, multiply the slope by 100 to obtain the viewport coefficient:

```text
viewport coefficient = 0.033333 × 100 = 3.333vw
```

## Step 2: Calculate the intercept

Substitute the minimum design point:

```text
intercept = 2rem - 0.033333 × 20rem
          = 1.333rem
```

## Step 3: Add the bounds

```css
.heading {
  font-size: clamp(
    2rem,
    1.333rem + 3.333vw,
    4rem
  );
}
```

At `20rem`, the preferred expression produces roughly `2rem`; at `80rem`, it produces roughly `4rem`. Outside that interval, `clamp()` holds the chosen bound.

## A reusable calculation

For minimum size `Fmin`, maximum size `Fmax`, minimum viewport `Wmin`, and maximum viewport `Wmax`:

```text
slope = (Fmax - Fmin) / (Wmax - Wmin)
vw coefficient = slope × 100
intercept = Fmin - slope × Wmin
```

Use consistent units for the four design values. `rem` is convenient because it keeps the text sizes, thresholds, and intercept responsive to the user's initial font size.

Avoid a negative font-relative intercept unless the bounded result has been tested carefully. An expression such as `10vw - 2rem` becomes smaller when a user increases the default font size, which reverses the intended relationship. A minimum bound may prevent microscopic text, but a positive relative contribution is easier to reason about.

## Exercise

Create a formula that scales from `1.5rem` at `24rem` to `3rem` at `72rem`.

### Solution

```text
slope = (3 - 1.5) / (72 - 24) = 0.03125
vw coefficient = 3.125vw
intercept = 1.5 - 0.03125 × 24 = 0.75rem
```

```css
.exercise-heading {
  font-size: clamp(
    1.5rem,
    0.75rem + 3.125vw,
    3rem
  );
}
```

Round only enough for maintainability, then test the actual computed values at both endpoints and between them.
