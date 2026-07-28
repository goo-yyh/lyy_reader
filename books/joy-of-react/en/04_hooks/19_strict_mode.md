# Strict Mode

In React, there are lots of subtle gotchas, things that can cause significant problems for our users, but that aren't necessarily obvious to us as developers.

React provides `StrictMode` to expose several classes of bug during development.

To enable “Strict Mode”, we wrap our application in a `React.StrictMode` element:

```jsx
import React from 'react';

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

This enables extra development-only checks for the wrapped tree. It does not change production behavior.

## Exposing missing cleanup with repeated setup

We're looking at the previous example, adding the spacebar keyboard shortcut to our media player.

Let's suppose we remove the cleanup function:

```jsx
React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Space') {
        setIsPlaying((currentIsPlaying) => !currentIsPlaying);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      // Removed the cleanup:
      // window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
```

This creates both a behavior leak and a potential memory leak:

- Every mount adds another listener.
- The browser keeps each listener and its closed-over values reachable until that listener is removed.

These problems can remain invisible during short manual tests: there may be no lint warning or immediate exception, while listeners and retained closures accumulate across mounts.

**To help us spot these sorts of issues in development, the React team has introduced Strict Mode.**

To enable Strict Mode, we wrap the `React.StrictMode` element around our application. This flips a switch inside React.

With Strict Mode enabled, this subtle problem has turned into a serious one: the spacebar key shortcut doesn't appear to work at all!

At the root of an application, Strict Mode performs an extra development-only setup → cleanup → setup cycle when an Effect first mounts. The following setup therefore runs twice with a cleanup opportunity in between:

```jsx
function handleKeyDown(event) {
  if (event.code === 'Space') {
    setIsPlaying((currentIsPlaying) => !currentIsPlaying);
  }
}

window.addEventListener('keydown', handleKeyDown);
```

As a result, two listeners remain for the same mounted component identity. Pressing Space queues two functional state updates. The first flips the boolean and the second flips it back, so the shortcut appears not to work.

To fix this problem, we can re-implement our cleanup function:

```jsx
React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Space') {
        setIsPlaying((currentIsPlaying) => !currentIsPlaying);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
```

In a production build, the initial sequence is:

- Mount
- Commit and run Effect setup

With root-level Strict Mode in development, the check is:

- Mount
- Commit and run Effect setup
- Run cleanup
- Run Effect setup again

The React team added this behaviour specifically to help surface subtle issues like this. Without a cleanup function, *lots* of things will break if we try and run them twice!

You might be thinking: *isn't it expensive to run all effects twice? Won't this affect performance?*

And the answer is yes, but with an asterisk.

Strict Mode only affects the *development* environment. It has no effect in production. This means that when we bundle and deploy our applications, Strict Mode is a no-op. It doesn't do anything.

Strict Mode does not create the underlying lifecycle bug; it makes the missing cleanup visible. A correct Effect should behave the same from the user's perspective whether setup runs once or follows setup → cleanup → setup.

Here is the intentionally broken example with listener cleanup disabled:

```jsx
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef(null);

  React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === 'Space') {
        setIsPlaying((currentIsPlaying) => !currentIsPlaying);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      // The cleanup work is disabled.
      // Because Strict Mode is enabled (in /index.js),
      // our keyboard shortcut shouldn't work.
      // window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  return (
    <div className="wrapper">
      <div className="media-player">
        <img alt="" src="https://sandpack-bundler.vercel.app/img/take-it-easy.png" />
        <div className="summary">
          <h2>Take It Easy</h2>
          <p>Bvrnout ft. Mia Vaile</p>
        </div>
        <button
          onClick={() => {
            setIsPlaying(!isPlaying);
          }}
        >
          {isPlaying ? <Pause /> : <Play />}
          <VisuallyHidden>Toggle playing</VisuallyHidden>
        </button>

        <audio
          ref={audioRef}
          src={src}
          onEnded={() => {
            setIsPlaying(false);
          }}
        />
      </div>
    </div>
  );
}

export default MediaPlayer;
```

## More information about Strict Mode

Strict Mode enables several development-only checks:

- Component render functions are called an extra time to reveal impure rendering.
- Effects perform an extra setup/cleanup cycle to reveal missing cleanup.
- Ref callbacks perform an extra setup/cleanup cycle to reveal missing ref cleanup.
- Deprecated APIs produce additional warnings.

For example, the Digital Clock's render log appears twice during a Strict Mode development check:

```jsx
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  // You should see this log *twice* per second
  // in Strict Mode, instead of only once.
  console.log('Clock re-render!');

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

export default Clock;
```

If you're curious, you can see a full list of Strict Mode changes by [reading the official documentation](https://react.dev/reference/react/StrictMode).

## The new default

Strict Mode is opt-in at the React API level, and many frameworks enable it by default. Check the framework configuration instead of assuming.

Most real-world projects use Strict Mode. In development, the following example logs “Mount check!” twice when wrapped in `<React.StrictMode>`, and once without it:

```jsx
import React from 'react';

function App() {
  React.useEffect(() => {
    console.log('Mount check!');
  }, []);

  return (
    <>
      Hello World!
    </>
  );
}

export default App;
```

In general, **I recommend leaving Strict Mode on.** The toggle is provided for troubleshooting purposes.
