# Challenge: An Update-Only Effect

Create `useUpdateEffect`, a low-level custom Hook that behaves like `useEffect` after dependency changes but does not run its setup during the initial mount.

Before using such a Hook, ask whether an Effect is needed at all. Derived values belong in rendering, and user actions often belong in event handlers. This abstraction is appropriate only when an external system must synchronize on updates but not on initial connection.

## Acceptance criteria

- Skip setup throughout the initial mount, including React Strict Mode's development stress cycle.
- Run setup after a dependency changes.
- Return and run the setup's cleanup before the next setup and on unmount.
- Use the latest committed setup function without treating its identity as a dependency.
- Keep the caller-provided dependency list unchanged.

## Hints

1. One ref can record whether the component completed mounting.
2. Use a second effect to set and reset that ref. Effect declaration order matters.
3. [`useEffectEvent`](https://react.dev/reference/react/useEffectEvent) gives effect logic access to the latest setup function.
4. The hooks linter cannot inspect a dependency list forwarded through a custom Hook, so this intentionally low-level abstraction needs a narrowly documented suppression.

## Reference solution

```jsx
import * as React from 'react';

function useUpdateEffect(setup, dependencies) {
  const hasMounted = React.useRef(false);
  const runSetup = React.useEffectEvent(setup);

  React.useEffect(
    () => {
      if (!hasMounted.current) {
        return undefined;
      }

      return runSetup();
    },
    // The caller owns this dependency list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    dependencies
  );

  React.useEffect(() => {
    hasMounted.current = true;

    return () => {
      hasMounted.current = false;
    };
  }, []);
}

export default useUpdateEffect;
```

The first effect is declared before the mount-tracking effect. On initial setup it sees `false` and skips. Strict Mode then performs cleanup and setup again; the second effect's cleanup resets the ref before the repeated first setup. On later updates, the ref is `true`, so the user's setup and cleanup participate normally.

## Edge cases and tests

Render a test component inside `<StrictMode>` and assert that setup has not run after mount. Change one dependency, verify one setup, change it again, and verify the previous cleanup runs before the next setup. Unmount and verify the active cleanup. Rerender with a new setup closure and confirm it reads current props.

Do not use this Hook to hide a missing dependency or to make an effect “run once.” Prefer a domain-specific Hook whose arguments make the synchronization contract explicit; it is easier to lint, test, and review.
