# Import Aliases

Deeply nested files often produce fragile relative imports:

```jsx
// src/app/profiles/[profileId]/page.jsx
import { getProfileInfo } from '../../../helpers/profiles';
```

Moving the page to another directory changes the path even though the dependency did not change. An import alias gives stable, project-root-based paths:

```jsx
import { getProfileInfo } from '@/helpers/profiles';
```

## Configure an alias

Next.js reads the standard `baseUrl` and `paths` options from `tsconfig.json` or `jsconfig.json`. A project with source code under `src/` can use:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

The key and target both contain `*`:

- `@/helpers/profiles` matches the `@/*` pattern.
- The captured part, `helpers/profiles`, replaces `*` in `./src/*`.
- The result resolves to `./src/helpers/profiles`.

If the application does not use a `src/` directory, point the alias at the project root:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Restart the development server and, if necessary, the editor's TypeScript service after changing this configuration.

## Use aliases intentionally

Aliases work well for imports that cross feature or route boundaries:

```jsx
import { getProfileInfo } from '@/data/profiles';
import Avatar from '@/components/avatar';
```

Short relative imports remain useful for files that belong together:

```jsx
import styles from './profile-card.module.css';
import { formatName } from './format-name';
```

This distinction communicates ownership: nearby files use relative paths, while shared modules use a stable alias.

## Aliases are resolution rules

An alias is not a JavaScript package and does not create an architectural boundary. It is a mapping interpreted by the compiler, bundler, editor, and other tools.

Every tool that resolves imports must understand the same mapping. Test runners, component explorers, standalone scripts, and lint rules may need their own configuration. If a tool fails with “module not found” while Next.js succeeds, compare its resolver configuration with `tsconfig.json`.

TypeScript's `paths` option also does not rewrite import strings by itself. The runtime or build tool must perform the same resolution. This is why aliases that work inside a Next.js build may fail in a plain Node.js script.

For a monorepo boundary, prefer real workspace packages with `package.json` exports. Aliases are best used inside one application; package exports provide a contract that other applications and tools can consume.

## Avoid ambiguous mappings

Keep the alias set small and non-overlapping:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@tests/*": ["./tests/*"]
    }
  }
}
```

Avoid mappings that hide which package is imported or that shadow installed packages. After changing an alias, verify both the application build and any tooling that imports application modules.

See the [Next.js installation guide](https://nextjs.org/docs/app/getting-started/installation) for the current generator options and the [TypeScript module reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html#paths) for the exact `paths` semantics.
