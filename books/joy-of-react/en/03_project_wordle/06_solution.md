# Solution and Design Decisions

The following sections describe one complete design for the five exercises. Compare state ownership, component responsibilities, and edge cases rather than expecting identical file boundaries or variable names.

## Exercise 1: GuessInput

> Hint
>
> Connect a controlled text input to a form. Submit through the form's `onSubmit` handler so that the button, Enter key, and assistive technology all use the same path.

`GuessInput` owns the tentative value. On submission it prevents navigation, sends the normalized guess to its parent, and clears the field.

> Expressing the complete constraint
>
> `minLength` and `maxLength` express the length requirement, but not the allowed characters. A `pattern` can state the full requirement—exactly five ASCII letters:
>
> ```jsx
> <input
>   required
>   minLength={5}
>   maxLength={5}
>   pattern="[a-zA-Z]{5}"
>   title="5 letter word"
> />
> ```
>
> The `pattern` attribute uses [Regular Expression syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions). Specifically what we're saying here is that the acceptable characters are letters (`[a-zA-Z]`), and that there should be exactly 5 of them `{5}`.
>
> `[a-zA-Z]` matches one ASCII letter and `{5}` requires exactly five repetitions. The `title` supplies an additional format hint when native constraint validation rejects the value:
>
> ![An input with the text “HIYA”. The tooltip says “Please match the requested format: 5 letter word”](../../images/03_project_wordle_06_01_an_input_with_the_text_hiya_the_tooltip_says_please_match_the_requested_format_5.png)
>
> Keep `required`, `minLength`, and `maxLength` as explicit constraints. Once the form owns validation, a separate `window.alert` would duplicate the same rule.

## Exercise 2: Keeping track of guesses

> Hint
>
> `Game` should keep submitted guesses in an ordered array in state.

For each submission, create a new array containing the old guesses and the new value, then pass it to the setter. Do not mutate the current array in place. The resulting array drives both the history and the number of attempts.

## Exercise 3: Guess slots

> Hint
>
> Each row contains five letter cells and the board contains six rows. The provided `range` helper can generate those fixed positions.

Split the board into a results list, one guess row, and individual cells. Submitted rows show letters; unused rows render empty cells. Index keys are appropriate for these fixed positions because the slots never reorder.

## Exercise 4: Game logic

> Hint
>
> The checking helper returns a status for each letter. Apply a class from that status to show a correct, misplaced, or incorrect letter.

Run the checker while rendering a submitted row. The raw guesses are independent state; the per-letter result is derived from a guess and the current answer.

> A different structure?
>
> It is also possible to evaluate a guess before storing it:
>
> ```jsx
> function Game() {
>   const [guesses, setGuesses] = React.useState([]);
>
>   function handleSubmitGuess(tentativeGuess) {
>     const checkedGuess = checkGuess(tentativeGuess, answer);
>     setGuesses([...guesses, checkedGuess]);
>   }
>
>   return (
>     <>
>       <GuessResults guesses={guesses} />
>       <GuessInput handleSubmitGuess={handleSubmitGuess} />
>     </>
>   );
> }
> ```
>
> This works, but storing raw guesses is usually easier to maintain. The checked result can always be derived from “guess + answer”, so storing both creates two representations that could drift apart.

> Importing instead of passing props?
>
> Importing the answer is valid when it is an immutable module constant. It is not a good representation for runtime data: a restart feature changes the answer, and production data may arrive asynchronously from a server. State or an upstream data source can pass such a value through props or Context. Prop-based ownership therefore leaves more room for extension.

## Exercise 5: Winning and losing

> Hint
>
> Derive a `status` value with three possible states: `running`, `won`, and `lost`. Render no banner while running, a success banner after a correct guess, and a failure banner after the sixth incorrect guess.

If the latest guess equals the answer, the status is `won`. Otherwise it becomes `lost` when the guess count reaches six, and remains `running` before that. Disable or remove the input after the game ends so a seventh guess cannot be submitted.

## Reference implementation

The core files below form a complete data flow. `GuessInput` owns only the unfinished text:

```jsx
function GuessInput({ gameStatus, onSubmitGuess }) {
  const [tentativeGuess, setTentativeGuess] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onSubmitGuess(tentativeGuess);
    setTentativeGuess('');
  }

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        required
        disabled={gameStatus !== 'running'}
        minLength={5}
        maxLength={5}
        pattern="[a-zA-Z]{5}"
        title="5 letter word"
        value={tentativeGuess}
        onChange={(event) => {
          setTentativeGuess(event.target.value.toUpperCase());
        }}
      />
    </form>
  );
}
```

The board always renders six rows. A submitted row derives its letter statuses with `checkGuess`; an unused row renders five empty cells:

```jsx
function Cell({ letter, status }) {
  const className = status ? `cell ${status}` : 'cell';

  return (
    <span className={className} aria-hidden="true">
      {letter}
    </span>
  );
}

function Guess({ value, answer }) {
  const result = checkGuess(value, answer);
  const accessibleLabel = result
    ? result
        .map(({ letter, status }) => `${letter}: ${status}`)
        .join(', ')
    : 'Empty guess row';

  return (
    <p className="guess" aria-label={accessibleLabel}>
      {range(5).map((index) => (
        <Cell
          key={index}
          letter={result?.[index].letter}
          status={result?.[index].status}
        />
      ))}
    </p>
  );
}

function GuessResults({ guesses, answer }) {
  return (
    <div className="guess-results" aria-label="Guess results">
      {range(NUM_OF_GUESSES_ALLOWED).map((index) => (
        <Guess
          key={index}
          value={guesses[index]}
          answer={answer}
        />
      ))}
    </div>
  );
}
```

`Game` owns the submitted guesses. The win/loss state is derived rather than synchronized through a second setter:

```jsx
const answer = sample(WORDS);

function Game() {
  const [guesses, setGuesses] = React.useState([]);

  const gameStatus =
    guesses.at(-1) === answer
      ? 'won'
      : guesses.length >= NUM_OF_GUESSES_ALLOWED
        ? 'lost'
        : 'running';

  function handleSubmitGuess(tentativeGuess) {
    if (gameStatus !== 'running') {
      return;
    }

    setGuesses((currentGuesses) => [
      ...currentGuesses,
      tentativeGuess,
    ]);
  }

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <GuessInput
        gameStatus={gameStatus}
        onSubmitGuess={handleSubmitGuess}
      />

      {gameStatus === 'won' && (
        <div className="happy banner" role="status">
          <p>
            <strong>Congratulations!</strong> Got it in{' '}
            <strong>
              {guesses.length === 1
                ? '1 guess'
                : `${guesses.length} guesses`}
            </strong>
            .
          </p>
        </div>
      )}

      {gameStatus === 'lost' && (
        <div className="sad banner" role="status">
          <p>
            Sorry, the correct answer is{' '}
            <strong>{answer}</strong>.
          </p>
        </div>
      )}
    </>
  );
}
```

The checking helper must handle repeated letters by consuming exact matches first, then misplaced matches from the remaining answer letters. A one-pass “does the answer include this letter?” check over-counts duplicates.

You can view all of the final code [on the “solution” branch](https://github.com/joy-of-react/project-wordle/compare/solution) on GitHub.

## Stretch goals

Two useful extensions are:

1. Add a visible keyboard and derive each key's status from the submitted guesses.
2. Show a restart button after the game ends. A restart should choose a new answer and reset the guesses together, so the board and game status cannot drift apart.
