# Deriving Values from State

State should contain the minimal changing information that React needs to remember. If a value can be calculated from current props and state during rendering, it is usually better to calculate it than to store a synchronized copy.

This is not about minimizing bytes. It is about minimizing independent facts that can disagree.

## Store source data, calculate its interpretation

Consider a word game. Submitted guesses are user input, so they belong in state:

```js
const [guesses, setGuesses] =
  React.useState([]);

// ['HELLO', 'WORLD']
```

Each letter's status depends on a guess and the current answer. That status can be derived:

```jsx
function Guess({ value, answer }) {
  const result = checkGuess(value, answer);

  return (
    <div
      className="guess"
      role="group"
      aria-label={`Guess: ${value}`}
    >
      {result.map(
        ({ letter, status }, index) => (
          <Cell
            key={index}
            letter={letter}
            status={status}
          />
        )
      )}
    </div>
  );
}
```

`checkGuess` is a pure function. Whenever `value` or `answer` changes, rendering calculates the matching result. There is no second state value to synchronize.

Storing both values would duplicate the same fact:

```js
function submitGuess(value) {
  const result = checkGuess(value, answer);

  setGuesses((current) => [
    ...current,
    {
      value,
      result,
    },
  ]);
}
```

If the answer, scoring rules, or guess later changes, the stored result can become stale. Every update path must remember to recalculate both representations.

With minimal state, editing a guess remains a direct transformation:

```js
function updateGuess(index, nextValue) {
  setGuesses((current) =>
    current.map((guess, guessIndex) =>
      guessIndex === index
        ? nextValue
        : guess
    )
  );
}
```

The next render automatically derives every affected letter status.

## Common derived values

Many values can be ordinary render-time constants:

```js
const fullName =
  `${firstName} ${lastName}`.trim();

const charsRemaining =
  maxChars - message.length;

const visibleItems = items.filter(
  (item) => item.category === selectedCategory
);
```

Putting these in state creates extra setters, extra update paths, and opportunities for temporary or permanent disagreement.

The official guide to [choosing state structure](https://react.dev/learn/choosing-the-state-structure) recommends avoiding redundant and duplicated state for this reason.

## Performance does not change the source of truth

Pure calculations during rendering are normal. Measure before optimizing: formatting a string or filtering a modest array is usually cheaper and safer than maintaining synchronized state.

If profiling identifies an expensive calculation, memoize the calculation rather than changing the data model:

```jsx
function Guess({ value, answer }) {
  const result = React.useMemo(
    () => checkGuess(value, answer),
    [value, answer]
  );

  return (
    <GuessCells result={result} />
  );
}
```

[`useMemo`](https://react.dev/reference/react/useMemo) is a performance optimization, not a semantic guarantee. The component must remain correct if React calculates the value again. Likewise, `memo` can reduce some child renders, but it does not define or guarantee component identity.

## When a calculated-looking value should be stored

A value belongs in state when it is an independent fact rather than a reproducible view of current inputs. Examples include:

- user input that must survive renders;
- a workflow phase changed by events or timers;
- a server response or historical snapshot that must not be reinterpreted later;
- an optimistic value awaiting external confirmation.

For example, preserving the exact score returned by a server at submission time may be a product requirement. In that case, the score is historical source data, even if a client function could calculate a similar value today.

Use three questions:

1. Given current props and state, is there exactly one correct value?
2. Can two stored representations become contradictory?
3. Is the value a current calculation, or an event-backed fact that must retain history?

Derive the first kind. Store the second only when it represents its own source of truth.
