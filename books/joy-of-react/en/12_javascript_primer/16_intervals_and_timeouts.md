# Intervals and Timeouts

Timers schedule callbacks as future event-loop tasks:

```js
const timeoutId = window.setTimeout(() => {
  console.log('At least one second has passed');
}, 1000);
```

The delay is a **minimum**, not an exact appointment. The callback cannot run until the current task and earlier queued work finish. Browsers may throttle timers in background tabs, and deeply nested short timers are clamped.

## One-time timeouts

`setTimeout` schedules one callback and returns an ID. Cancel it before it runs with `clearTimeout`:

```js
const timeoutId = window.setTimeout(() => {
  showReminder();
}, 5 * 60 * 1000);

window.clearTimeout(timeoutId);
```

Writing `5 * 60 * 1000` communicates five minutes more clearly than `300000`.

Never pass a string of code to a timer. A function is easier to analyze and avoids eval-like security risks.

## Repeating intervals

`setInterval` schedules repeated callbacks:

```js
const intervalId = window.setInterval(() => {
  updateClock();
}, 1000);

window.clearInterval(intervalId);
```

An interval does not automatically wait for an asynchronous callback to finish. If the work can take longer than the interval, executions may overlap.

Use a recursive timeout for async polling so the next delay begins after the current request settles:

```js
function startPolling() {
  let stopped = false;
  let timeoutId;

  async function poll() {
    try {
      await refreshData();
    } finally {
      if (!stopped) {
        timeoutId = window.setTimeout(poll, 10_000);
      }
    }
  }

  poll();

  return () => {
    stopped = true;
    window.clearTimeout(timeoutId);
  };
}
```

Production polling should also cancel the active request, pause when appropriate, and apply backoff after repeated failures.

## Timer cleanup in React

Create and clear a timer in the same effect:

```jsx
import { useEffect, useState } from 'react';

function ElapsedSeconds() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return <output>{seconds}</output>;
}
```

The functional state update avoids capturing a stale `seconds` value. Cleanup prevents an orphan interval after unmount and makes the effect safe under React's development setup-cleanup check.

## Practice

Implement `startCountdown(seconds, onTick, onDone)`. It should call `onTick` immediately and once per second, call `onDone` after reaching zero, and return a cancellation function.

## Solution

```js
function startCountdown(seconds, onTick, onDone) {
  let remaining = Math.max(0, seconds);
  let intervalId;
  let finished = false;

  function finish() {
    if (finished) {
      return;
    }

    finished = true;
    window.clearInterval(intervalId);
    onDone();
  }

  onTick(remaining);

  if (remaining === 0) {
    finish();
  } else {
    intervalId = window.setInterval(() => {
      remaining -= 1;
      onTick(remaining);

      if (remaining === 0) {
        finish();
      }
    }, 1000);
  }

  return () => {
    finished = true;
    window.clearInterval(intervalId);
  };
}
```

The `finished` guard prevents `onDone` from firing twice. Cancellation is safe before or after the countdown completes.
