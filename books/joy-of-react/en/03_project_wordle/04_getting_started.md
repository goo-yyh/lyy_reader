# Getting Started

After installing the dependencies and starting the development server, inspect the project's boundaries:

- The `README.md` file is the home base. It includes detailed instructions for each step.
- `docs/end-result.html` provides an example of the raw markup the finished challenge should produce.
- All CSS is provided ahead of time, inside `styles.css`. As long as you follow the suggested markup, you won't have to fuss with any CSS.
- New components can be generated with the `new-component` NPM script.

`docs/end-result.html` is an example rather than a byte-for-byte target. Component boundaries and final DOM details may differ as long as behavior, accessibility, and the styling contract remain correct. The sample markup does not include every input constraint, so the React implementation must still enforce the requirements.

## Component directory convention

Each component has a directory and an `index.js` re-export:
> ```text
> src/
> └── components/
>     ├── App/
>     │   ├── App.js
>     │   └── index.js
>     └── Game/
>         ├── Game.js
>         └── index.js
> ```

This gives implementation, tests, and component-specific assets a clear home while allowing consumers to import the directory without repeating the filename. React does not require this layout; a flatter structure can be better for a small project. Consistency and clear ownership matter more than the exact convention.

## Suggested implementation order

For each README exercise:

1. Identify the new user behavior and the data that determines it.
2. Render static markup first to confirm the component structure and class names.
3. Promote changing data to state and establish one-way data flow through props.
4. Test normal input, boundary input, and repeated interactions in the browser.
5. Resolve console errors before moving to the next responsibility.

This separates structural, state, and game-rule problems instead of debugging them all at the end.
