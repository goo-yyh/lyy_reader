# Derived Values and Independent State

“Derive what you can” is a source-of-truth rule, not a command to eliminate every state variable that happens to correlate with another one.

The deciding question is whether the value is completely determined by current inputs.

## A truly derived game outcome

If a word game ends immediately after a correct guess or the final allowed attempt, its outcome is deterministic:

```js
function getGameOutcome({
  guesses,
  answer,
  maxAttempts,
}) {
  if (guesses.includes(answer)) {
    return 'won';
  }

  if (guesses.length >= maxAttempts) {
    return 'lost';
  }

  return 'playing';
}
```

The component needs only the submitted guesses:

```jsx
function Game({
  answer,
  maxAttempts = 6,
}) {
  const [guesses, setGuesses] =
    React.useState([]);

  const outcome = getGameOutcome({
    guesses,
    answer,
    maxAttempts,
  });

  return <p>Game outcome: {outcome}</p>;
}
```

Storing `outcome` separately would permit contradictions such as `outcome === 'won'` when no guess matches the answer. Deriving it removes that impossible state.

## Workflow state can be independent

Now add product behavior that guesses cannot describe:

- an introduction screen waits for the user to start;
- a reveal animation temporarily disables input;
- the user can pause and resume;
- the server can reject or retry a submission.

These are event-driven workflow phases, not interpretations of the guesses array:

```jsx
function Game({
  answer,
  maxAttempts = 6,
}) {
  const [guesses, setGuesses] =
    React.useState([]);
  const [phase, setPhase] =
    React.useState('ready');

  const outcome = getGameOutcome({
    guesses,
    answer,
    maxAttempts,
  });

  const canAcceptGuess =
    phase === 'playing' &&
    outcome === 'playing';

  // phase: ready | playing | revealing | paused
  // outcome: playing | won | lost

  return (
    <p data-phase={phase}>
      {canAcceptGuess
        ? 'Ready for a guess'
        : `Current result: ${outcome}`}
    </p>
  );
}
```

`phase` deserves state because user actions, animation completion, and network events change it independently. `outcome` remains derived because the same guesses, answer, and attempt limit always produce the same result.

This separation is more precise than one overloaded `gameStatus` value. It distinguishes **workflow** from **game result**, and each has one source of truth.

## Historical facts are not current derivations

A value can be mathematically reproducible and still represent an event-backed fact. Suppose the server records the scoring-rule version and awarded points when a guess is submitted:

```js
{
  guess: 'CRANE',
  awardedPoints: 420,
  scoringVersion: 3,
}
```

Recomputing that record with today's scoring function would rewrite history. The stored score is canonical event data, not redundant UI state.

## A disciplined exception test

Before adding apparently redundant state, ask:

1. Can a pure function determine the value from current props and state?
2. Would storing both values allow contradictory combinations?
3. Does the value change because of its own user, timer, network, or browser event?
4. Must it preserve what was true at an earlier moment?
5. Can the concerns be split into a derived value and a smaller independent state?

If the first two answers are yes, derive the value. If the third or fourth is yes, it may be an independent fact worth storing. The fifth question often produces the clearest model.

The React guidance on [choosing state structure](https://react.dev/learn/choosing-the-state-structure) emphasizes avoiding redundant and contradictory state while still grouping genuinely related state. The goal is not blind rule-following; it is a model in which each fact has one clear owner.
