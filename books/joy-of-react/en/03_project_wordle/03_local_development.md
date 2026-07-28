# Local Development

Wordle is a multi-file project, so a complete local environment is useful for editing, dependency management, and end-to-end testing. This section covers obtaining the project files, installing dependencies, starting the development server, and troubleshooting common setup failures.

> Already comfortable with Git and NPM?
>
> Clone the [project-wordle repository](https://github.com/joy-of-react/project-wordle), run `npm install` and `npm run dev` from its root, then use `README.md` as the exercise entry point.

## Node, NPM, and the command line

This project invokes Node.js and NPM from the command line. NPM installs dependencies and runs project scripts; Parcel transforms JSX, bundles modules, and starts the local server.

Honor the Node version declared by the repository's `.nvmrc`, `.node-version`, or `package.json` `engines` field. If the repository declares none, use a currently supported Node.js LTS release.

## Getting the project files

The project lives in the [project-wordle GitHub repository](https://github.com/joy-of-react/project-wordle).

With Git, fork the repository and clone your copy so that you can preserve commits and synchronize changes.

Without Git, open the repository's **Code** menu, choose **Download ZIP**, and extract it into a writable directory:

![Screenshot showing where the “download” button is found on the linked Github page](../../images/03_project_wordle_03_01_screenshot_showing_where_the_download_button_is_found_on_the_linked_github_page.png)

Keep development projects in a dedicated directory, but do not place this project inside another existing Node project; nested dependency and Git boundaries are easy to confuse.

## Running a local development server

Modern React applications transform JSX into browser-executable JavaScript, resolve modules, and provide fast updates during development. This project uses [Parcel](https://parceljs.org/) for that workflow without requiring manual bundler configuration.

In a terminal, enter the project root—the directory containing `package.json`—and install dependencies:

```bash
npm install
```

After installation succeeds, start the development server:

```bash
npm run dev
```

The terminal prints the actual local address:

![Terminal output showing a development server successfully booted up](../../images/03_project_wordle_03_02_terminal_output_showing_a_development_server_successfully_booted_up.png)

Open that address in a browser. It is commonly `http://localhost:1234`, but use the port shown by the current process. The initial page should display “Word Game”:

![Screenshot of a browser window showing the title “Word Game”, and not much else](../../images/03_project_wordle_03_03_screenshot_of_a_browser_window_showing_the_title_word_game_and_not_much_else.png)

Seeing this page confirms that the dependencies, entry files, and development server are working. Keep the terminal process running; press `Ctrl + C` when you want to stop it.

## Troubleshooting

Before changing versions or deleting dependencies, confirm the current directory and record `node --version`, `npm --version`, and the complete error. Preserve `package-lock.json`; it defines the dependency tree the project resolved.

### malloc error

Some Node and native-dependency combinations can produce an error such as:

```text
malloc: Incorrect checksum for freed object 0x1234: probably modified after being freed.
```

Native-module errors like this often appear when a project is run with an unsupported Node.js release or when dependencies were installed under a different Node version. Check the repository's `README.md`, `.nvmrc`, and `package.json` `engines` field, then use a currently supported LTS release that satisfies those requirements.

On macOS and Linux, [NVM](https://github.com/nvm-sh/nvm) can install and switch between Node versions. On Windows, use WSL with NVM or a Windows-compatible version manager. After switching versions, reinstall the project's dependencies so native packages are built for the active runtime.

### win32-x64 native-module error

If you're using Windows, you might run into an issue like this:

```text
Error: The specified module could not be found.
C:\Users\developer\project-wordle\node_modules\@parcel\fs-search\fs-search.win32-x64-msvc.node
    at Object.Module._extensions..node (internal/modules/cjs/loader.js:1144:18)
  code: 'ERR_DLOPEN_FAILED'
```

This means a native module could not load. Confirm that the Node architecture matches the operating system and install the Microsoft Visual C++ Redistributable required by the dependency. WSL is another option, but do not share one `node_modules` directory between Windows and WSL; install dependencies inside the environment that runs them.

### Hot Reload not working

If saving a file does not update the page, check these conditions in order:

1. The development server is still running and its terminal contains no compile error.
2. When Parcel runs in WSL, the project is stored in the Linux filesystem rather than a mount such as `/mnt/c`.
3. The editor does not save by deleting and recreating the file. Neovim users can set `:set backupcopy=yes` so file watchers receive the edit.
4. The browser is open to the port printed by the current server, not an address left over from a previous run.

### Missing @parcel/core dependency

An incomplete dependency tree or incompatible Node/NPM combination can produce an error like this:

```text
@parcel/core: Failed to resolve 'public/index.html'
@parcel/resolver-default: Could not resolve module "@parcel/core" from ".../node_modules/@parcel/resolver-default/node_modules/@parcel/fs/lib/index.js"
```

This can be caused by an incompatible Node/NPM combination or an incomplete dependency installation. Switch to a supported version that matches the repository requirements, remove the incomplete installation, and install from the lockfile again.

### Audit warnings

When you first run `npm install`, you'll likely notice some warnings, including some pretty scary-sounding ones about vulnerabilities:

![Screenshot of a terminal output showing “2 high severity vulnerabilities”](../../images/03_project_wordle_03_04_screenshot_of_a_terminal_output_showing_2_high_severity_vulnerabilities.png)

Treat audit output as a prompt to investigate, not as proof that the application is exploitable or safe. Read the linked advisories, determine whether the affected package is used at runtime or only during development, and check whether the vulnerable code path is reachable in this project.

Prefer normal dependency updates and review the resulting lockfile and tests. Avoid running `npm audit fix --force` blindly, because it may install breaking major versions. For a production-focused view, `npm audit --omit=dev` excludes development-only packages, but development dependencies can still matter on developer machines and in CI.

## Using the README

The project's `README.md` is the entry point for its five exercises. Read the current step completely before editing, then compare the result with every acceptance criterion.

In VS Code, run `Markdown: Open Preview` from the command palette to render its headings, lists, code, and images. The preview displays instructions; test the actual application in the browser, including input, submission, win/loss flows, and console errors.

If you use VS Code as your editor, I *strongly* suggest using its built-in markdown renderer:

In addition to the helpful formatting, this view allows you to *see the images*, which is critical.

The command we want is `Markdown: Open Preview`. To enter this command, open the Command Palette by pressing ⌘ + Shift + P.
