# ESLint

ESLint performs configurable static analysis. It can find unused variables, unreachable branches, suspicious comparisons, unsafe patterns, and framework-specific mistakes without executing the application.

```js
const subtotal = 20;
const unusedTaxRate = 0.2;

console.log(subtotal);
```

Whether `unusedTaxRate` is reported, and whether it is a warning or error, depends on the active rules.

## Configuration

Modern ESLint projects use a flat configuration exported from `eslint.config.js`. A minimal JavaScript setup can extend the recommended core rules:

```js
// eslint.config.js
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  js.configs.recommended,
  {
    ignores: ['dist/**', 'coverage/**'],
    rules: {
      'no-console': 'warn',
    },
  },
]);
```

React projects normally add maintained presets for React, Hooks, accessibility, TypeScript, or the chosen framework. Read each preset's scope: a rule that needs type information or browser globals may require additional parser and environment configuration.

Rules have three common severities: off, warning, and error. Set policy in the shared config so the editor, command line, and CI agree.

## Run and fix lint checks

Expose the command through package scripts:

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  }
}
```

`--fix` applies only fixes a rule marks as automatic. Review the diff and run tests afterward; syntactically valid automatic changes can still affect intent.

When a diagnostic appears:

1. Read the rule name and message.
2. Understand the risk the rule is trying to prevent.
3. Fix the code when the rule applies.
4. Change shared configuration when the project intentionally follows a different policy.
5. Suppress one occurrence only when the exception is real, and state why.

```js
// A migration must preserve this legacy global until the final cutover.
// eslint-disable-next-line no-undef
legacyAnalytics.track('checkout');
```

Avoid file-wide `eslint-disable` comments: they hide unrelated future defects. Also avoid treating every warning as a formatting issue. Prettier controls layout; ESLint should focus on correctness, maintainability, framework rules, and other properties formatting cannot decide.

Editor integration should run the project's local ESLint version and show the rule name. The terminal command remains the source of truth because it matches CI and analyzes the full intended file set.
