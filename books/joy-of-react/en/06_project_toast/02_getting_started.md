# Getting Started

Clone or download the [project-toast repository](https://github.com/joy-of-react/project-toast), then read its current `README.md`. The repository is the executable project; this chapter supplies the reasoning, hints, and solutions.

## Run the project

Use a currently supported Node.js LTS release that satisfies the repository's `package.json` engine requirements. From the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by the development server. The initial page should match this layout:

![Screenshot of a web page with the title “Toast Playground”, showing a couple of form controls](../../images/06_project_toast_02_01_screenshot_of_a_web_page_with_the_title_toast_playground_showing_a_couple_of_for.png)

The repository also includes a component generator:

```bash
npm run new-component ToastProvider
```

This command is optional; creating the files manually produces the same result.

## Before changing code

1. Run the starter project and confirm that it loads.
2. Read one exercise and its acceptance criteria at a time.
3. Keep the browser console and ESLint diagnostics visible.
4. After each exercise, test mouse, keyboard, and repeated-add/remove behavior.

If Parcel's cache becomes inconsistent, stop the development server, remove only the project's `.parcel-cache` directory, and start it again. If a Context consumer reports an undefined value, first verify that its Provider wraps the entire consumer subtree.
