# Challenge: Smallest Common Multiple

Implement a function that returns the smallest positive integer divisible by every integer in an inclusive range.

For example, `smallestMultiple(1, 4)` is `12`, because 12 is divisible by 1, 2, 3, and 4.

## Acceptance criteria

- Accept two positive integers in either order.
- Include both endpoints.
- Return the mathematically smallest common multiple.
- Reject zero, negative values, non-integers, and results beyond JavaScript's safe-integer range.
- Avoid checking every candidate number one by one.

## Hints

1. The least common multiple of `a` and `b` is `a / gcd(a, b) * b`.
2. Euclid's algorithm finds the greatest common divisor by repeatedly replacing `(a, b)` with `(b, a % b)`.
3. Fold the range into one result: combine the current least common multiple with the next integer.

## Reference solution

```js
function greatestCommonDivisor(a, b) {
  let left = a;
  let right = b;

  while (right !== 0) {
    [left, right] = [right, left % right];
  }

  return left;
}

function leastCommonMultiple(a, b) {
  const result = (a / greatestCommonDivisor(a, b)) * b;

  if (!Number.isSafeInteger(result)) {
    throw new RangeError('Result exceeds the safe-integer range');
  }

  return result;
}

function smallestMultiple(rangeStart, rangeEnd) {
  if (
    !Number.isSafeInteger(rangeStart) ||
    !Number.isSafeInteger(rangeEnd) ||
    rangeStart < 1 ||
    rangeEnd < 1
  ) {
    throw new TypeError('Range endpoints must be positive integers');
  }

  const start = Math.min(rangeStart, rangeEnd);
  const end = Math.max(rangeStart, rangeEnd);
  let result = 1;

  for (let value = start; value <= end; value += 1) {
    result = leastCommonMultiple(result, value);
  }

  return result;
}

export default smallestMultiple;
```

If the range contains `n` integers, the loop runs `n` times. Euclid's algorithm is logarithmic in the values being combined, which is dramatically better than brute-force search for ordinary ranges.

## Edge cases and tests

Check `smallestMultiple(1, 4) === 12`, `smallestMultiple(1, 10) === 2520`, `smallestMultiple(4, 1) === 12`, and `smallestMultiple(7, 7) === 7`. Confirm that `0`, `-2`, and `2.5` throw. Large exact results eventually exceed `Number.MAX_SAFE_INTEGER`; production code that needs them should use `BigInt` consistently rather than returning an imprecise number.
