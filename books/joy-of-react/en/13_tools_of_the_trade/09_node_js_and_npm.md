# Node.js and npm

Node.js is a JavaScript runtime outside the browser. React code ultimately runs in a browser or another renderer, but much of the development toolchain—framework CLIs, test runners, compilers, and bundlers—runs on Node.js.

The two environments overlap without being identical:

- Node provides APIs for files, processes, and servers.
- Browsers provide APIs for documents, windows, and user interaction.
- Modern versions of both support many web standards, but an API must still exist in the environment where the code executes.

This distinction explains errors such as `document is not defined` in a server process or `process is not defined` in unbundled browser code.

## Install the project's supported version

For a new project, use an actively supported Node.js release. For an existing project, first check constraints in `package.json`, version files such as `.nvmrc`, the README, and CI configuration. A version manager makes it practical to switch between projects without replacing a system-wide installation.

Verify the executables selected by the current shell:

```sh
node --version
npm --version
```

When these report an unexpected version, open a fresh terminal after changing the version manager, then inspect `PATH` and the project instructions.

## Run JavaScript with Node

Running `node` without a filename opens a read-evaluate-print loop (REPL), useful for small experiments:

```sh
node
```

Press Ctrl+D on an empty POSIX input line or enter `.exit` to leave the REPL.

For repeatable work, put code in a file and run it explicitly:

```js
// scripts/check-environment.mjs
console.log({
  node: process.version,
  directory: process.cwd(),
});
```

```sh
node scripts/check-environment.mjs
```

The `.mjs` extension selects ECMAScript modules. A project can also make `.js` files use that module system with `"type": "module"` in `package.json`. Follow the existing project's module convention rather than mixing CommonJS and ESM accidentally.
