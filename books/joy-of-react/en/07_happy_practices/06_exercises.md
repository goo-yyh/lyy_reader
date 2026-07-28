# Exercise: Compose a Message

Build a message form with a character counter:

![A message composer showing the number of characters remaining](../../images/07_happy_practices_06_01_screenshot_of_the_old_twitter_ui_showing_130_characters_left_after_the_user_has.png)

The message text is the source of truth. The remaining count must always agree with it.

## Requirements

- Store only the message text in state.
- Derive the remaining character count during rendering.
- Do not use an Effect to synchronize the count.
- Prevent blank or over-limit submissions.
- Provide explicit button types so “Clear” never submits the form.
- Connect the counter to the textarea for assistive technology.

## Solution

```jsx
import React from 'react';

import VisuallyHidden from './VisuallyHidden';
import styles from './ComposeMessage.module.css';

function ComposeMessage({
  maxChars = 280,
  onSubmit,
}) {
  const [message, setMessage] =
    React.useState('');
  const inputId = React.useId();
  const counterId = `${inputId}-remaining`;

  const charsRemaining =
    maxChars - message.length;
  const isBlank =
    message.trim().length === 0;
  const isOverLimit =
    charsRemaining < 0;
  const countStatus = isOverLimit
    ? 'over'
    : charsRemaining <= 15
      ? 'warning'
      : 'normal';

  function handleSubmit(event) {
    event.preventDefault();

    if (isBlank || isOverLimit) {
      return;
    }

    onSubmit(message);
    setMessage('');
  }

  return (
    <form
      className={styles.wrapper}
      onSubmit={handleSubmit}
    >
      <div className={styles.header}>
        <label htmlFor={inputId}>
          Message
        </label>
        <span
          id={counterId}
          className={styles.count}
          data-status={countStatus}
        >
          <VisuallyHidden>
            Characters remaining:
          </VisuallyHidden>
          {charsRemaining}
        </span>
      </div>

      <textarea
        id={inputId}
        className={styles.textarea}
        value={message}
        required
        aria-describedby={counterId}
        aria-invalid={isOverLimit}
        onChange={(event) => {
          setMessage(event.target.value);
        }}
      />

      <div className={styles.footer}>
        <button
          type="button"
          disabled={message.length === 0}
          onClick={() => {
            setMessage('');
          }}
        >
          Clear
        </button>
        <button
          type="submit"
          disabled={isBlank || isOverLimit}
        >
          Send
        </button>
      </div>
    </form>
  );
}

export default ComposeMessage;
```

Each keystroke updates `message`, which triggers a render. `charsRemaining`, `isBlank`, `isOverLimit`, and `countStatus` are recalculated from the same snapshot before React commits the UI, so they cannot lag behind the textarea.

An Effect would run after the commit. Mirroring the count into state would therefore require an extra render and briefly create a render in which the text and count disagree. Effects are for synchronization with systems outside this render calculation; subtraction is part of rendering itself.

The submit handler repeats the validity guard because forms can be submitted through the keyboard or code, not only by clicking the disabled button.
