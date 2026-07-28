# JavaScript Primer

React uses ordinary JavaScript for data transformation, control flow, modules, asynchronous work, and browser APIs. Syntax such as `{...props}`, `items.map(...)`, and `await fetch(...)` is JavaScript rather than React-specific magic.

This module builds the language model needed to read and write that code confidently.

## Scope

The chapters cover four connected areas:

1. **Language fundamentals:** expressions, truthiness, logical operators, bindings, mutation, and functions.
2. **Data syntax:** object and array destructuring, property shorthand, rest, spread, and iteration methods.
3. **Runtime behavior:** modules, timers, global events, promises, and `async`/`await`.
4. **Web communication:** HTTP methods, Fetch, and response status codes.

The DOM chapter explains the imperative browser operations that React normally coordinates. Understanding those operations makes refs, effects, event cleanup, and hydration constraints easier to reason about.

## How to use this module

Read the chapters in order if these features are new. Otherwise, use each chapter as a reference when unfamiliar syntax appears.

Every technical chapter ends with a small practice problem and a complete solution. Try the problem first, then compare behavior and reasoning rather than only comparing punctuation.

Run standalone JavaScript examples in a browser console or a local `.js` file. Examples that use `document`, `window`, or `navigator` require a browser; examples that use JSX require a React build environment.
