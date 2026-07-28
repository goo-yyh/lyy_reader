# Media Queries

Media queries conditionally add CSS when the output environment matches a test. They do not replace the base rule, create a separate cascade, or increase selector specificity.

```css
.signup-button {
  color: deeppink;
  font-size: 1rem;
}

@media (width <= 25rem) {
  .signup-button {
    font-size: 2rem;
  }
}
```

At widths up to `25rem`, the button receives declarations from both rules. If declarations conflict, the normal cascade decides the winner: origin, importance, cascade layer, specificity, scoping proximity, and source order still apply.

```html
<style>
  @media (width <= 25rem) {
    .signup-button {
      font-size: 2rem;
    }
  }

  .signup-button {
    font-size: 1rem;
  }
</style>

<button class="signup-button">Sign up</button>
```

In this example the later declaration wins at every width because both selectors have equal specificity.

## Range syntax and logic

Modern range syntax can express inclusive and exclusive bounds without inventing one-pixel gaps:

```css
@media (width >= 40rem) {
  /* 40rem and wider */
}

@media (30rem <= width < 60rem) {
  /* At least 30rem, but less than 60rem */
}
```

The prefixed form remains valid:

```css
@media (min-width: 40rem) {
  /* Equivalent to width >= 40rem */
}
```

Use `and` when every condition must match, a comma or `or` when any condition may match, and `not` to negate a condition. Viewport dimensions can be fractional, so complementary rules should share a boundary with `<`/`>=` rather than `600px`/`601px`.

## Mobile-first progression

A mobile-first stylesheet puts the narrow, linear layout in the base rules and adds complexity when space becomes available:

```css
.page {
  display: grid;
  gap: 1rem;
}

@media (width >= 45rem) {
  .page {
    grid-template-columns: 16rem minmax(0, 1fr);
  }
}
```

This is a useful default because the unqualified styles are simple and robust. A desktop-first component can still be appropriate when simplifying an established wide design. Consistency matters, but clarity matters more: a bounded query is reasonable when a design genuinely exists only in a middle range.

```css
@media (35rem <= width < 64rem) {
  .toolbar {
    grid-template-columns: 1fr auto;
  }
}
```

Do not choose breakpoints from device labels such as “tablet.” Resize until content becomes cramped, unreadable, or wasteful, then place the breakpoint at that transition.

## Relative breakpoint units

For width breakpoints, `em` is a strong default:

```css
@media (width >= 50em) {
  /* Wide layout */
}
```

In media-query conditions, `em` and `rem` are both resolved from the browser's initial font size. They are not affected by an `html { font-size: ... }` declaration, but they can respond to the user's default font-size preference. This lets a layout move to a roomier form when enlarged text needs more horizontal space.

![A pixel breakpoint retaining a cramped multi-column layout with enlarged text](../../images/06_responsive_css_04_01_the_desktop_layout_is_used_with_huge_text_and_not_much_space_for_it.png)

![A relative breakpoint switching enlarged text to the spacious narrow layout](../../images/06_responsive_css_04_02_the_mobile_layout_is_used_with_huge_text_and_plenty_of_space_for_it.png)

Pixels are still appropriate when a condition truly describes a fixed pixel characteristic. The unit should express the reason for the breakpoint, not follow a universal rule.

## Component-local organization

Keep a component's responsive rules near its base rules, whether the project uses plain CSS, CSS Modules, a preprocessor, or CSS-in-JS:

```jsx
const SignupButton = styled.button`
  color: deeppink;
  font-size: 1rem;

  @media (width >= 40em) {
    font-size: 1.25rem;
  }
`;
```

The important property is locality: a reader should be able to see the component's default state and its conditional changes together.

For full syntax and supported media features, see [MDN's media-query guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using).
