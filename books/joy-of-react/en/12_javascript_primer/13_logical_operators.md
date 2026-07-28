# Logical and Nullish Operators

JavaScript's logical operators short-circuit and return operands rather than always returning booleans.

## Logical AND: `&&`

`left && right` returns the first falsy operand. If the left operand is truthy, the right operand is evaluated and returned:

```js
'ready' && 42; // 42
0 && expensiveOperation(); // 0; function is not called
```

In a longer chain, evaluation stops at the first falsy value. If every earlier value is truthy, the final operand is returned.

Use `Boolean(expression)` when the result must specifically be `true` or `false`.

## Logical OR: `||`

`left || right` returns the first truthy operand:

```js
const avatar =
  userAvatar ||
  teamAvatar ||
  '/images/default-avatar.png';
```

Evaluation stops as soon as a truthy value is found. If all earlier operands are falsy, the final operand is returned.

Because `0`, `''`, and `false` are falsy, `||` is unsuitable when those are valid values.

## Nullish coalescing: `??`

`left ?? right` evaluates and returns the right operand only when the left operand is `null` or `undefined`:

```js
0 ?? 10; // 0
'' ?? 'Untitled'; // ''
null ?? 'Untitled'; // Untitled
```

This makes `??` a precise defaulting operator for nullable data.

JavaScript requires parentheses when `??` is mixed directly with `&&` or `||`:

```js
const label = (customLabel ?? generatedLabel) || 'Untitled';
```

The parentheses also make the intended precedence visible.

## Logical NOT: `!`

`!value` converts the value to boolean and negates it:

```js
!0; // true
!'hello'; // false
```

Double negation converts without retaining the negation:

```js
!!'hello'; // true
```

## Conditional rendering in React

This pattern is common:

```jsx
{items.length > 0 && <ItemList items={items} />}
```

Avoid using a number directly on the left:

```jsx
{items.length && <ItemList items={items} />}
```

When the array is empty, the expression returns `0`, and React renders that zero. A comparison produces an actual boolean and avoids the stray text.

## Practice

Complete `getDisplayName` with these rules:

1. Select `explicitName` whenever it is not nullish, even when it is empty.
2. Otherwise select `profile.name`.
3. For display, replace an empty or missing selected value with `"Anonymous"`.

## Solution

```js
function getDisplayName(explicitName, profile) {
  const selectedName = explicitName ?? profile.name;
  return selectedName || 'Anonymous';
}

console.log(getDisplayName('', { name: 'Ada' }));
// Anonymous
```

The first step uses `??`, so an explicit empty string is selected instead of `profile.name`. The second step intentionally treats that selected empty string as unsuitable for display and applies the final label. Separating selection from presentation makes the two rules explicit.
