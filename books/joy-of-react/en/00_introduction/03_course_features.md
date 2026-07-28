# Course Roadmap

The main curriculum is intended to be read in order. It starts with React fundamentals, develops a deeper model of state and Hooks, then moves into component design, full-stack rendering, animation, and cumulative projects.

## Reference modules

React development depends on knowledge beyond React itself:

- JavaScript fundamentals and modern syntax;
- Node.js, npm, and package scripts;
- formatting, linting, and editor workflows;
- build tools and React frameworks.

The **JavaScript Primer** explains language concepts used throughout the examples. **Tools of the Trade** covers the surrounding development toolchain. Use these modules when a linked concept is unfamiliar; they are references, not prerequisites that must be read all at once.

## Reading and practice

For each topic:

1. Read the mechanism, not just the final code.
2. Predict the output before running the example.
3. Change props, initial state, or a condition and explain the new result.
4. Format the code and address relevant lint warnings.
5. Summarize when the technique should and should not be used.

When an example loops or behaves unexpectedly, check whether it updates state during render, whether an Effect has complete dependencies and symmetrical cleanup, and whether an event handler was invoked instead of passed as a function.
