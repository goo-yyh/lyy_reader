# Package Management with npm

The npm command-line tool installs packages and manages a project's dependency metadata. The npm registry is the service from which packages are commonly downloaded. Other package managers can use the same registry, but a repository should normally use the manager indicated by its lockfile and `packageManager` field.

## The package manifest

`package.json` is a version-controlled manifest:

```json
{
  "name": "reader-app",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "vite": "^7.0.0",
    "vitest": "^3.0.0"
  }
}
```

The exact versions here are illustrative; a real project should choose mutually compatible, supported releases. `dependencies` are required by the application at runtime or during deployment. `devDependencies` are needed to develop, test, or build it. The distinction can affect production installs and deployment systems even when a frontend bundler later excludes development tools from browser output.

`private: true` protects an application package from accidental publication. The `scripts` object defines stable project commands.

## Installing dependencies

Install a runtime dependency:

```sh
npm install react
```

Install a development-only tool:

```sh
npm install --save-dev prettier
```

npm updates the manifest and lockfile, then places installed packages under `node_modules`. Do not edit `node_modules` or commit it: the directory is generated and can be recreated.

Version ranges such as `^19.0.0` express which future releases are acceptable. Changing a range is a project decision; the lockfile records the concrete resolved graph currently used.

## Lockfiles and reproducible installs

`package-lock.json` records exact direct and transitive dependency resolutions plus integrity data. Commit it with the manifest. Use one package manager and one corresponding lockfile so local development and CI resolve the same graph.

For day-to-day dependency changes, use:

```sh
npm install
```

For CI or a clean, reproducible install from an existing lockfile, use:

```sh
npm ci
```

`npm ci` requires the manifest and lockfile to agree, removes an existing `node_modules`, and does not rewrite dependency metadata. That makes drift fail visibly instead of being silently repaired.

## Reviewing package changes

A package can execute installation scripts and becomes part of the project's supply chain. Before adding or updating one:

1. Check its purpose, ownership, maintenance, license, and supported environments.
2. Review the manifest and lockfile diff.
3. Run tests, types, lint, and a production build.
4. Treat automated vulnerability reports as leads: confirm whether the vulnerable path is reachable and whether the proposed upgrade is compatible.

Use `npm exec tool` to run a project-local executable when needed. Be cautious with commands that fetch and execute an undeclared package by name; confirm the package and version first.
