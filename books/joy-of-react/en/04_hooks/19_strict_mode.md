# Strict Mode

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.10-strict-mode

In React, there are lots of subtle gotchas, things that can cause significant problems for our users, but that aren't necessarily obvious to us as developers.

To help us find and fix these issues, the React team has introduced a new “Strict Mode”.

To enable “Strict Mode”, we wrap our application in a `React.StrictMode` element:

```jsx
import React from 'react';

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

This element flips a switch inside React, adding in a bunch of restrictions and safeguards designed to improve the robustness of our application.

One of these tweaks in particular is pretty controversial, and has led to a lot of confusion.

Let's talk about it.

Video Summary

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

As we've discussed, this introduces a *memory leak*:

- Every time this component is mounted, we add another event listener, stacking them up like hotcakes
- Because the
  
  handleKeyDown
  
  callback references a part of the component instance —
  
  setIsPlaying
  
  — the JS garbage collector can't clean up the instances.

**Here's the thing, though:** these problems are *super* subtle, in that they only show up in long-running processes / on machines with really limited memory. We likely won't notice any performance problems as we test, even if we unmount/remount the component a few times.

And there's no other clues, either; no lint warnings, no console errors.

Our first clue that something is wrong will likely come days or weeks after we deploy this code. Our support team will start seeing tickets like "Why is this media player using 90% of my computer's memory?", or "Why is this media player causing my fans to spin up like jet engines??".

Let me tell you, as someone who has been on support rotation and had to hunt down bugs like this: *it's no fun at all*.

**To help us spot these sorts of issues in development, the React team has introduced Strict Mode.**

To enable Strict Mode, we wrap the `React.StrictMode` element around our application. This flips a switch inside React.

With Strict Mode enabled, this subtle problem has turned into a serious one: the spacebar key shortcut doesn't appear to work at all!

To explain what's going on here: Strict Mode automatically **reruns all effects.** And so, the following code is executed *twice*, not once:

```jsx
function handleKeyDown(event) {
  if (event.code === 'Space') {
    setIsPlaying((currentIsPlaying) => !currentIsPlaying);
  }
}

window.addEventListener('keydown', handleKeyDown);
```

As a result, we register two event listeners, both connected to the same component instance. When we hit the "Space" key, we call `setIsPlaying(!false)`, setting it to `true`... but then we immediately call it *again*, setting it back to `false`.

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

In "Normal" mode, here's the sequence of operations:

- Mount
- Run effect

In Strict Mode, the sequence is:

- Mount
- Run effect
- Run cleanup
- Re-run effect

The React team added this behaviour specifically to help surface subtle issues like this. Without a cleanup function, *lots* of things will break if we try and run them twice!

You might be thinking: *isn't it expensive to run all effects twice? Won't this affect performance?*

And the answer is yes, but with an asterisk.

Strict Mode only affects the *development* environment. It has no effect in production. This means that when we bundle and deploy our applications, Strict Mode is a no-op. It doesn't do anything.

So far in this course, we have *not* been using Strict Mode, because it *does* make things a bit more complicated, and `useEffect` is already complicated enough when we're first learning it. But now that we've covered the basics, I think it's worth flipping the switch.

It can definitely make some situations more challenging, but the thing to remember is that Strict Mode doesn't *cause* problems, it *surfaces* problems. Strict Mode turns subtle bugs into glaringly-obvious ones. In the long run, Strict Mode should make our life easier, not harder.

> Video skipped.

Here's the sandbox from the video above:

```html
import React from 'react';
import { Play, Pause } from 'react-feather';

import VisuallyHidden from './VisuallyHidden';

function MediaPlayer({ src }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioRef = React.useRef();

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
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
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

In addition to re-running all effects, Strict Mode changes a number of other things. We can group these changes into 2 categories:

- Safeguards designed to amplify potential issues
- Warnings about deprecated APIs

Unless you find yourself working in a legacy codebase (at least 5 years old), you're not likely to run into any of the deprecation warnings.

But you *are* likely to notice some of the safeguards, like the one we saw above about duplicated effects. At this time of writing, all of these safeguards follow the same pattern: **running things twice.**

For example, in Strict Mode, each render is automatically re-run. If we take another look at the Digital Clock example with Strict Mode enabled, we notice that each re-render happens twice:

```html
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

While Strict Mode is technically an optional, “opt in” mode, it's quickly become the standard way to use React. Just about every boilerplate and meta-framework will use Strict Mode by default!

I want to make sure you're learning "real-world" React, and most real-world projects use Strict Mode. And so, from this moment onwards, **Strict Mode will be enabled by default on this course platform.**

I've added a little toggle to the sandbox which will show you whether Strict Mode is enabled, and allow you to toggle it on:

![Toggle that reads 'Strict Mode', with a glowing green LED](../../images/04_hooks_19_01_toggle_that_reads_strict_mode_with_a_glowing_green_led.png)

Try it out for yourself here! You should see two “Mount check!” console logs when Strict Mode is enabled, and only one when it's disabled:

```html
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
