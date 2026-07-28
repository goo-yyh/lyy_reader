# Starting a New Project

The official project generator for Next.js is `create-next-app`. It creates the directory structure, installs dependencies, and adds scripts that match the selected Next.js version.

Before creating a project, check the requirements for the version you plan to install. For example, Next.js 16 requires Node.js 20.9 or newer. These requirements change, so treat the [installation guide](https://nextjs.org/docs/app/getting-started/installation) and the project's `package.json` as the source of truth.

## Create the application

Choose one package manager and keep its lockfile:

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

For a non-interactive setup using the current defaults:

```bash
npx create-next-app@latest my-app --yes
```

For the Next.js 16 CLI used in this chapter, those defaults include TypeScript, ESLint, Tailwind CSS, the App Router, Turbopack, and the `@/*` import alias. Defaults and prompts are versioned behavior, so inspect the generated files instead of assuming that another release uses the same template.

The interactive generator can ask about:

- TypeScript.
- A linter.
- React Compiler.
- Tailwind CSS.
- A `src/` directory.
- The App Router.
- A custom import alias.

None of these choices is irreversible. Pick options that match the team and codebase rather than copying a universal preset.

## Understand the generated project

A typical App Router project contains:

```text
my-app/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── package-lock.json
```

If the `src/` option is enabled, `app/` lives at `src/app/`.

The important package scripts are usually:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

- `dev` starts the development server.
- `build` creates an optimized production build.
- `start` serves a build that already exists.
- `lint` runs the configured linter. In Next.js 16, `next lint` no longer exists and `next build` does not run linting for you.

## Record the actual versions

`latest` means “latest when the command ran”, not a permanent behavior contract. Before following version-sensitive instructions, check what was installed:

```bash
npx next --version
npm ls next react react-dom
node --version
```

Commit the package manifest and lockfile together. A clean install in continuous integration can then reproduce the dependency graph:

```bash
npm ci
```

Upgrade deliberately rather than rerunning the generator over an existing project. Read the [upgrade guide](https://nextjs.org/docs/app/getting-started/upgrading), review breaking changes, update dependencies, and run the complete validation suite.

## First verification

Before adding features:

1. Start the development server and open the home page.
2. Run the linter and tests configured by the project.
3. Create a production build.
4. Start that build locally and test the important routes.

This small baseline makes later failures easier to attribute to an application change rather than to the initial environment.
