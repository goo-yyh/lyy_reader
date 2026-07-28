# Truthy and Falsy Values

Conditions accept any JavaScript value. The language converts that value to a boolean to decide which branch runs:

```js
const user = { name: 'Ada' };

if (user.name) {
  console.log('The user has a non-empty name');
}
```

`user.name` is a string, but a non-empty string is truthy.

## The falsy values

Almost every JavaScript value is truthy. The standard falsy values are:

```js
false;
0;
-0;
0n;
'';
null;
undefined;
NaN;
```

Empty arrays and objects are truthy because every object is truthy:

```js
Boolean([]); // true
Boolean({}); // true
```

Whitespace is still string content, so `' '` is truthy.

## Explicit boolean conversion

`Boolean` documents an intentional conversion:

```js
Boolean('hello'); // true
Boolean(''); // false
Boolean(0); // false
Boolean(12); // true
```

Double negation performs the same conversion:

```js
!!'hello'; // true
!!0; // false
```

The first `!` converts and negates; the second negates the boolean again. Prefer whichever form is clearest in the surrounding code.

## Missing values are not the same as falsy values

Using `||` as a default replaces every falsy value:

```js
const savedVolume = 0;
const volume = savedVolume || 0.5;

console.log(volume); // 0.5, probably unintended
```

Use nullish coalescing when only `null` or `undefined` means “missing”:

```js
const volume = savedVolume ?? 0.5;

console.log(volume); // 0
```

The same distinction matters for empty strings, `false`, and `0n`. Decide whether the domain considers them valid values before choosing a fallback.

## Practice

Implement `normalizePreferences` so an explicit volume of `0` and an explicit compact value of `false` are preserved. Use `0.8` and `true` only when the corresponding value is nullish.

```js
normalizePreferences({ volume: 0, compact: false });
// { volume: 0, compact: false }

normalizePreferences({});
// { volume: 0.8, compact: true }
```

## Solution

```js
function normalizePreferences(preferences) {
  return {
    volume: preferences.volume ?? 0.8,
    compact: preferences.compact ?? true,
  };
}
```

`||` would incorrectly replace both valid falsy values. `??` falls back only for `null` and `undefined`.
