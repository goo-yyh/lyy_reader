# Prettier

Prettier is a formatter. It parses source code and prints an equivalent program using a consistent layout:

```js
function summarize( firstValue,secondValue ){return {total:firstValue+secondValue}}
```

Formatted output:

```js
function summarize(firstValue, secondValue) {
  return { total: firstValue + secondValue };
}
```

The formatter changes layout, not the intended behavior. It removes style debates from review and keeps unrelated diffs easier to read. It does not prove that code is correct, accessible, secure, or even type-safe.

## Install and configure it in the project

Install a local, exact version so contributors and CI use the same formatter:

```sh
npm install --save-dev --save-exact prettier
```

Add a small repository configuration:

```json
{
  "singleQuote": true,
  "trailingComma": "all"
}
```

Save it as `.prettierrc`, and add generated or third-party paths to `.prettierignore`:

```text
dist
coverage
public/generated
```

Expose both write and verification commands:

```json
{
  "scripts": {
    "format": "prettier . --write",
    "format:check": "prettier . --check"
  }
}
```

Run `npm run format` to update files and `npm run format:check` in CI to fail when committed files are not formatted.

## Editor integration

Configure the editor to use the project's Prettier installation and optionally format on save. Repository settings should identify the default formatter for supported file types so a contributor's global extension choices do not silently change output.

If editor and command-line results differ, compare:

- The selected Prettier version.
- Which configuration file was discovered.
- Whether the file is ignored.
- Which parser or language mode was selected.

A formatting failure often exposes a syntax problem, an unsupported file type, or invalid configuration. Read the actual error; lack of formatting alone does not identify the cause.

## Keep escape hatches narrow

Use `prettier-ignore` only when automated layout genuinely harms meaning:

```js
// prettier-ignore
const matrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
```

The comment applies to the next syntax node. Explain unusual formatting when its purpose is not obvious, and avoid disabling formatting for an entire file.

Prettier and ESLint solve different problems. Let Prettier own layout, let ESLint own code-quality rules, and disable conflicting stylistic lint rules with the ecosystem's compatibility configuration rather than running two tools that repeatedly rewrite each other's output.
