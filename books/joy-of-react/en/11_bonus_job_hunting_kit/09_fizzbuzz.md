# Challenge: FizzBuzz

FizzBuzz is small enough to expose control-flow decisions without requiring framework knowledge.

## Prompt

Implement `fizzbuzz(n)` for an integer `n`.

## Acceptance criteria

- Return `"FizzBuzz"` when `n` is divisible by both 3 and 5.
- Return `"Fizz"` when it is divisible only by 3.
- Return `"Buzz"` when it is divisible only by 5.
- Return `undefined` otherwise.
- Do not print the result or loop over a range; the function handles one value.

Examples: `fizzbuzz(2)` is `undefined`, `fizzbuzz(3)` is `"Fizz"`, and `fizzbuzz(30)` is `"FizzBuzz"`.

## Hints

1. The remainder operator `%` is zero when one integer divides another.
2. Check the combined case first. Otherwise, `15` would match the “divisible by 3” branch too early.
3. Prefer code that mirrors the requirements over a clever compression.

## Reference solution

```js
function fizzbuzz(n) {
  const isDivisibleByThree = n % 3 === 0;
  const isDivisibleByFive = n % 5 === 0;

  if (isDivisibleByThree && isDivisibleByFive) {
    return 'FizzBuzz';
  }

  if (isDivisibleByThree) {
    return 'Fizz';
  }

  if (isDivisibleByFive) {
    return 'Buzz';
  }

  return undefined;
}

export default fizzbuzz;
```

The function performs a constant amount of work, so its time and space complexity are both `O(1)`.

## Edge cases and tests

Test one value from every branch: `2`, `3`, `5`, and `15`. Add negative values such as `-3` and `-10`; divisibility still works because their remainder is zero. Under the stated integer contract, `0` is divisible by both values and therefore returns `"FizzBuzz"`. If a product requirement should reject zero, non-integers, or non-numbers, add that validation explicitly instead of relying on coercion.
