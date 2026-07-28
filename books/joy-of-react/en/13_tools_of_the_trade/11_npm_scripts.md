# npm Scripts

The `scripts` field in `package.json` gives a project stable, memorable command names:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "eslint .",
    "format:check": "prettier . --check"
  }
}
```

Run a script with:

```sh
npm run build
```

`start`, `stop`, `test`, and a few lifecycle names can omit `run`, but consistently writing `npm run <name>` makes the script source explicit.

During a package script, npm adds `node_modules/.bin` to `PATH`. That is why `"vite"` invokes the version installed by this project without a global installation. It also makes local and CI behavior more predictable.

## Design scripts as an interface

Names such as `dev`, `build`, `test`, `lint`, and `typecheck` are conventions rather than requirements. A good script:

- Does one understandable task.
- Returns exit code `0` on success and non-zero on failure.
- Avoids interactive prompts when it will run in CI.
- Works in every operating system the project supports.
- Does not hide essential configuration in one developer's shell.

Forward extra options after `--`:

```sh
npm run test -- src/components/Button.test.jsx
```

The called program receives the remaining argument. Whether it accepts that argument depends on the program.

Avoid installing project CLIs globally. Declaring them in `devDependencies` and invoking them through scripts keeps the executable version coupled to the lockfile.

Before running scripts from an unfamiliar repository, inspect their definitions. A package script is a shell command with the same permissions as the user who launched it.
