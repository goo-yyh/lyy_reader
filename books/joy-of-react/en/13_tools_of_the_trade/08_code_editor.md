# Code Editor

A code editor should make project structure, diagnostics, and automated changes visible. VS Code is a common cross-platform choice, but the same principles apply to other editors.

Open the project directory rather than an isolated file. This gives the editor enough context to resolve imports, find configuration, search the project, and run language services:

```sh
code .
```

If the `code` command is unavailable, open the folder from the editor's interface or install its command-line launcher.

## A dependable project setup

Prioritize capabilities that reveal the repository's own rules:

- JavaScript and TypeScript language support for completion, navigation, and type diagnostics.
- Formatter integration that uses the project's installed version and configuration.
- Linter integration that reads the project's ESLint configuration.
- Git changes, search, and test output that remain easy to inspect.

Install extensions selectively. Each extension runs code and can alter files, so review its publisher, permissions, maintenance, and workspace trust requirements. Avoid collecting overlapping formatters or linters that fight over the same file.

Prefer repository configuration over personal settings. Files such as `.editorconfig`, formatter configuration, and lint configuration keep editor behavior aligned with command-line checks and CI. A useful save workflow is:

1. Format with the configured formatter.
2. Apply only safe, explicit lint fixes.
3. Save the file.
4. Run the relevant test or type-check command.

Editor diagnostics are fast feedback, not a substitute for project commands. Before sharing a change, run the repository's formatter check, linter, tests, type checker, and build as appropriate.
