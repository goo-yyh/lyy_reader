# The Cascade

An element can match many CSS rules at once:

```html
<style>
  p {
    color: hsl(0deg 0% 10%);
    font-weight: 700;
  }

  .introduction {
    color: violet;
  }
</style>

<p class="introduction">
  Hello world
</p>
```

The paragraph is bold and violet. There is no conflict for `font-weight`, so the declaration from `p` applies. Both rules declare `color`, so the cascade chooses one value for that property.

The cascade works **property by property**. It does not choose an entire rule and discard the others.

## The decision order

Specificity is only one stage of the algorithm. A useful author-facing model is:

1. **Relevance:** keep declarations whose selectors match and whose conditions, such as media queries, are true.
2. **Origin and importance:** compare user-agent, user, and author origins, and whether a declaration is marked `!important`.
3. **Cascade layer:** compare the priority of the `@layer` containing each declaration.
4. **Specificity:** compare selectors that are still tied.
5. **Scoping proximity:** for equally specific rules inside `@scope`, the rule whose scope root is closer wins.
6. **Order of appearance:** if everything else ties, the later declaration wins.

Only declarations still tied after one stage reach the next. A selector with enormous specificity cannot rescue a declaration that already lost to a higher-priority origin or layer.

Animations and transitions occupy special positions in this order. While a transition is actively producing a value, that value outranks even important declarations. Animation values outrank normal declarations but lose to important ones.

### Origin and `!important`

For ordinary declarations, author styles beat user styles, which beat user-agent defaults. Important declarations reverse the relevant origin order: important user preferences outrank important author styles, and important user-agent rules can outrank both.

This reversal is intentional. A user may need a personal stylesheet for legibility or accessibility. Avoid using `!important` merely to win a local selector contest; it moves the declaration into a different priority group and makes later overrides harder.

## Specificity

Within the same origin, importance group, and layer, selectors are compared as a three-part weight:

1. ID selectors
2. Class selectors, attribute selectors, and pseudo-classes
3. Type selectors and pseudo-elements

Compare each column from left to right:

```css
/* 0-0-1 */
button {
  color: navy;
}

/* 0-1-0 */
.action {
  color: seagreen;
}

/* 1-0-0 */
#save {
  color: rebeccapurple;
}
```

If all three selectors match the same button, `#save` wins. If specificity ties, source order breaks the tie:

```css
.action {
  color: seagreen;
}

.action {
  color: darkorange;
}
```

The button is dark orange because the second declaration appears later.

Inline `style` attributes take precedence over normal author rules in the same overall origin. `!important` is not an extra specificity point; importance is decided before specificity.

The `:where()` pseudo-class is useful when you want a precise match without adding specificity:

```css
/* The whole selector has specificity 0-0-1. */
:where(.dialog, .popover) button {
  font: inherit;
}
```

The arguments inside `:where()` contribute zero specificity. By contrast, `:is()`, `:not()`, and `:has()` take the specificity of their most specific selector argument.

## Cascade layers

Layers let a project define priority explicitly instead of inflating selectors:

```css
@layer reset, base, components, utilities;

@layer base {
  #save {
    color: navy;
  }
}

@layer components {
  .button {
    color: seagreen;
  }
}

@layer utilities {
  :where(.danger) {
    color: crimson;
  }
}
```

For **normal** declarations, a later layer outranks an earlier layer. The low-specificity utility rule therefore beats the ID rule in `base`. Normal styles that are not in any layer outrank all normal layered styles.

Important declarations reverse layer order. Among layered `!important` declarations, an earlier layer wins; important declarations outside a layer have lower priority than important declarations inside layers. This reversal lets an early guardrail layer protect a small set of essential declarations without increasing selector specificity.

Declare the order once, near the entry point:

```css
@layer guardrails, reset, base, components, utilities;
```

Adding rules to those named layers later does not change their established order.

## A limited JavaScript analogy

The final result can resemble object merging:

```js
const appliedStyles = {
  ...lowerPriorityDeclarations,
  ...higherPriorityDeclarations,
};
```

This analogy explains why non-conflicting properties survive and conflicting properties are replaced. It does **not** model how CSS decides priority: origins, importance, layers, selector specificity, scopes, inheritance, and source order all participate before the browser obtains that final set.

Component-scoped styles reduce accidental conflicts, but they do not turn off the cascade. Global rules, third-party CSS, state selectors, inline styles, and layers can still interact. A small, predictable specificity policy is more robust than assuming a framework makes specificity irrelevant.

For a full precedence table, see [MDN's introduction to the cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction).

## Practice

Given the layered CSS above, determine the button color:

```html
<button id="save" class="button danger">
  Delete draft
</button>
```

Then append this unlayered rule:

```css
.button {
  color: black;
}
```

### Solution

Before the unlayered rule is added, the button is crimson. `utilities` is the latest of the three matching normal layers, so its declaration wins before specificity is compared.

After the unlayered rule is added, the button is black. Unlayered normal author styles outrank normal styles in named layers, even though `.button` is less specific than `#save`.
