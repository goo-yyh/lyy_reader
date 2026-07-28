# Exercise: Default State and Resets

Review this counter:

```jsx
function Counter({
  initialCount = 0,
}) {
  const [count, setCount] =
    React.useState(initialCount);

  return (
    <button
      type="button"
      onClick={() => {
        setCount((current) => current + 1);
      }}
    >
      {count}
    </button>
  );
}
```

Answer four questions:

1. What is the source of truth after the component mounts?
2. What happens if the parent later passes a different `initialCount`?
3. How should the parent deliberately reset the uncontrolled counter?
4. How should the API change if the parent must control every count update?

## Analysis

`useState(initialCount)` uses the prop only while initializing that mounted component. Afterward, the local `count` state is the source of truth. A later prop change does not overwrite it.

That behavior is valid, but the API should make it unmistakable. React's state-structure guidance recommends an `initial` or `default` prefix when later prop updates are intentionally ignored. `defaultCount` also matches native APIs such as `defaultValue`:

```jsx
function Counter({
  defaultCount = 0,
}) {
  const [count, setCount] =
    React.useState(defaultCount);

  return (
    <div>
      <output>{count}</output>
      <button
        type="button"
        onClick={() => {
          setCount((current) => current + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
}
```

Copying a prop into state is problematic when the prop name implies ongoing control. It is appropriate here because the contract explicitly says “use this value only as the initial default.” The official guide on [choosing state structure](https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state) makes the same distinction.

## Resetting an uncontrolled counter

If a new session should create a fresh counter, give the component a new identity:

```jsx
function ScoreSession({
  sessionId,
  startingScore,
}) {
  return (
    <Counter
      key={sessionId}
      defaultCount={startingScore}
    />
  );
}
```

Changing `sessionId` remounts `Counter`, so `useState` reads the new default. This also resets every other state value and DOM node in the counter subtree. Use the key only when a full reset matches the product meaning.

React's guide to [preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state#resetting-state-with-a-key) documents this key-based reset.

## Controlled alternative

If the parent needs to set, reset, persist, or coordinate the count at any time, make the value controlled:

```jsx
function Scoreboard() {
  const [score, setScore] =
    React.useState(10);

  return (
    <section>
      <Counter
        count={score}
        onCountChange={setScore}
      />
      <button
        type="button"
        onClick={() => {
          setScore(10);
        }}
      >
        Reset score
      </button>
    </section>
  );
}

function Counter({
  count,
  onCountChange,
}) {
  return (
    <div>
      <output>{count}</output>
      <button
        type="button"
        onClick={() => {
          onCountChange(count + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
}
```

Now `score` in `Scoreboard` is the sole source of truth. `Counter` renders the value and requests a change; it does not mirror the prop into local state.

The API decision follows ownership:

- use `defaultCount` when the counter owns later updates;
- use `count` and `onCountChange` when the parent owns them;
- use a new key when the domain identity changes and the whole uncontrolled subtree should reset.
