# Side Effects

Rendering a React component should be a pure calculation: given the same props, state, and context, it should return the same element description. Rendering should not modify the DOM, start timers, send requests, or register global listeners.

Applications still need to interact with systems outside React, for example:

- making network requests;
- creating and clearing timers;
- reading or writing `localStorage`;
- subscribing to events from `window`, `document`, or an external data source;
- controlling browser APIs or third-party widgets.

Operations that observe or change the world outside the component are called **side effects**.

## Where side effects belong

A side effect does not automatically require `useEffect`. Choose its location based on what caused it:

1. **Caused by a specific user action:** put it in that event handler. For example, send an order after a purchase click or update a media element after the user selects a playback speed. The handler expresses the cause directly.
2. **Caused by the component being present or by a reactive value changing:** use an Effect to synchronize React with an external system. For example, subscribe to a chat room on mount and switch subscriptions when `roomId` changes.
3. **Derivable during render:** do not use a side effect. Filtered lists, combined names, and values calculated from props should be derived directly, with memoization considered only when performance requires it.

`useEffect` runs after React commits a render. It is appropriate for “the committed UI now represents this state, so synchronize the external system to the same state”—not as a general-purpose time to run code.

## Responsibilities of an Effect

A reliable Effect usually has three parts:

- **Synchronization:** connect to the external system or update it to match current props and state.
- **Complete dependencies:** list every reactive value read by the synchronization logic so React can resynchronize when one changes.
- **Cleanup:** unsubscribe, clear timers, abort work, or release resources. React calls cleanup before the next synchronization and when the component is removed.

If an Effect is difficult to write, first verify that it truly synchronizes an external system. Many complicated Effects are actually responding to an event or copying state that can be calculated during render. Moving that logic back to the event handler or render often makes the design simpler.

## A practical view of best practices

Side effects are a common source of subtle React bugs: missing dependencies read stale values, missing cleanup duplicates subscriptions, and unnecessary Effects create extra render chains. The rules are not about stylistic perfection; they make cause and effect predictable.

When diagnosing a side effect, ask:

1. Does this code need to touch a system outside React?
2. Which user event or committed render state causes it?
3. Is repeated setup safe?
4. When must the external resource be released?
5. When dependencies change, should the existing connection update or be cleaned up and recreated?

The following lessons apply these questions with `useEffect`, dependency arrays, and cleanup functions. Keep the main boundary in mind: **render describes the UI, event handlers respond to user actions, and Effects synchronize external systems with committed UI state.**
