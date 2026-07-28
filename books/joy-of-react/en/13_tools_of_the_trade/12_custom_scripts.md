# Custom Project Scripts

Package scripts are most useful as a thin, stable interface. When a task needs branching, file handling, or structured error reporting, move the logic into a checked-in Node.js program rather than packing it into a long shell expression.

```json
{
  "scripts": {
    "content:check": "node scripts/check-content.mjs",
    "build": "npm run content:check && vite build"
  }
}
```

```js
// scripts/check-content.mjs
import { access } from 'node:fs/promises';

const requiredFiles = ['content/index.json', 'public/favicon.svg'];

try {
  await Promise.all(requiredFiles.map((file) => access(file)));
  console.log('Content inputs are present.');
} catch (error) {
  console.error('A required content input is missing.');
  console.error(error.message);
  process.exitCode = 1;
}
```

This script uses project-relative paths, reports a clear failure, and sets a non-zero exit status so `vite build` will not run after a failed check.

## Sequence, parallelism, and lifecycle hooks

Use `&&` for tasks that depend on earlier success:

```json
{
  "scripts": {
    "verify": "npm run format:check && npm run lint && npm run test"
  }
}
```

Independent tasks can run in parallel through a cross-platform task runner or CI jobs. Parallel execution is not automatically better: avoid it when tasks modify the same files, compete for a port, or depend on shared state.

npm recognizes matching `pre` and `post` lifecycle scripts:

```json
{
  "scripts": {
    "prebuild": "node scripts/generate-content.mjs",
    "build": "vite build",
    "postbuild": "node scripts/check-output.mjs"
  }
}
```

Running `npm run build` invokes `prebuild`, then `build`, then `postbuild` if each previous stage succeeds. This can be convenient, but implicit hooks are easy to overlook. Prefer an explicit orchestration script when the order is important to readers:

```json
{
  "scripts": {
    "build": "npm run content:generate && vite build && npm run output:check"
  }
}
```

Keep scripts deterministic and non-destructive by default. Validate inputs before writing, write generated artifacts to documented locations, and make errors include the failing file or command. The same script should behave consistently in an editor terminal, a fresh checkout, and CI.
