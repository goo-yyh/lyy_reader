# Local Development

Source: https://courses.joshwcomeau.com/joy-of-react/project-wordle/03-dev-server

Throughout this course so far, you've been building your React skills in the embedded code playgrounds within this course platform. This widget is great for smaller self-contained exercises, but it's not quite up to the task here.

Instead, we'll download and run the project on our local development machine.

> Not your first rodeo?
>
> This lesson is all about getting the project downloaded and running on your local development machine. If you're already familiar with Git and NPM, you can skip this lesson.
>
> Here's the Github repo URL, for you to clone and run with NPM:
>
> - https://github.com/joy-of-react/project-wordle

> An online backup
>
> For best results, I recommend running this project on your local machine. That said, if you’re having trouble getting a development environment up and running, there is a backup option using CodeSandbox:
>
> - Work on CodeSandbox
>
> CodeSandbox is an online development environment. You’ll need to create an account in order to create your own editable copy of the project.
>
> The `README.md` file contains all the info you’ll need to complete this project.

## Node, NPM, and the command line

In this lesson, we'll be using Node.js via the command line to install dependencies and run a local development server.

**Not sure how to use these tools?** The [Tools of the Trade](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade) bonus module covers everything you need to know. Here are the most critical lessons:

1. The Terminal
  
  , and related sub-lessons
2. Code Editor
3. Node.js and NPM
  
  , and related sub-lessons

If you're relatively new to modern front-end development, I suggest going through the **[entire bonus module](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade)!**

If you have any questions, feel free to ask on Discord.

## Downloading the source code

The project source code exists on Github, at the following URL: [https://github.com/joy-of-react/project-wordle](https://github.com/joy-of-react/project-wordle).

If you're familiar with Git, you can fork this project and clone it onto your own computer.

If you're not familiar with Git, you can download a .zip file containing everything you need:

![Screenshot showing where the “download” button is found on the linked Github page](../../images/03_project_wordle_03_01_screenshot_showing_where_the_download_button_is_found_on_the_linked_github_page.png)

I recommend creating a `/joy-of-react` directory to house this and future Joy of React projects, but you can clone/copy the project wherever works best for you!

## Running a local development server

As we've learned so far in the course, modern React applications require some pretty sophisticated tooling. We need to do things like:

- Compile our JSX into plain JavaScript.
- Bundle all of our individual
  
  .js
  
  files together, so the browser doesn't have to download dozens/hundreds of files.
- Compress and minify our JS so that the bundles are smaller.

These days, fortunately, we don't have to configure any of this manually. There are many wonderful tools that will manage all of this for us, giving us a friendly way to benefit from these features.

In this project, we'll use [Parcel](https://parceljs.org/). It's a modern, super-fast, batteries-included build tool that hides all of this complexity for us.

To run a local development server, we first need to install third-party dependencies (eg. React, Parcel). This can be done by `cd`-ing into the root project folder and running the following command:

```bash
npm install
```

Once the dependencies have been downloaded, you can run a dev server with the following command:

```bash
npm run dev
```

This will start a local development server. The terminal output should look something like this:

![Terminal output showing a development server successfully booted up](../../images/03_project_wordle_03_02_terminal_output_showing_a_development_server_successfully_booted_up.png)

We can see from this output that a local development server is running at `http://localhost:1234`. In most terminal applications, you should be able to click this URL to visit it in-browser. If clicking it doesn't work, you can copy/paste.

You should see the following:

![Screenshot of a browser window showing the title “Word Game”, and not much else](../../images/03_project_wordle_03_03_screenshot_of_a_browser_window_showing_the_title_word_game_and_not_much_else.png)

If you're seeing this, you're all set!

## Troubleshooting

### Malloc issue

Recently, several students have reported hitting this error:

```
malloc: Incorrect checksum for freed object 0x1234: probably modified after being freed.
```

This seems to be an issue with the latest release of Node.js. To fix it, you can switch to the LTS (Long Term Support) version. At the time of writing, that’s version 20.18.

I recommend using [NVM](https://github.com/nvm-sh/nvm) (Node Version Manager), which lets you install and hop between multiple versions of Node/NPM. This is really convenient, since different projects have different Node version requirements.

If you're a windows user, you'll need to [set up WSL](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup#windows-setup) in order to take advantage of NVM.

### win32-x64 issues

If you're using Windows, you might run into an issue like this:

```
Error: The specified module could not be found.
C:\Users\josh\project-wordle\node_modules\@parcel\fs-search\fs-search.win32-x64-msvc.node
    at Object.Module._extensions..node (internal/modules/cjs/loader.js:1144:18)
  code: 'ERR_DLOPEN_FAILED'
```

This can happen if your computer is missing Microsoft Visual C++. You can download it here:

- Visual C++ Redistributable for Visual Studio 2015

**You can also fix this issue by moving to WSL (Windows Subsystem for Linux).** This allows you to run Linux within Windows, and this generally solves a lot of issues, since many packages and tools in the JavaScript community were built with Linux/macOS in mind.

I share instructions for setting up WSL here:

- Tools of the Trade, Windows Setup

### Hot Reload not working

Some students have reported that the “hot reload” feature doesn’t work. When saving their changes, the page wasn’t updating automatically, and they had to kill and restart the dev server to see their changes.

We’ve discovered two main causes for this:

1. If you’re using WSL (Windows Subsystem for Linux), it’s important that the project files are stored within Linux, so that Parcel can manage all of the dev server files. The easiest way to set this up is to run the
  
  git clone
  
  command directly from the WSL terminal.
2. Neovim will destroy and recreate files when editing them, which means that Parcel never gets the “edit” signal. You can fix this by running
  
  :set backupcopy=yes
  
  within Neovim.

### Missing @parcel/core dependency

Several students have gotten an error like this:

```
@parcel/core: Failed to resolve 'public/index.html'
@parcel/resolver-default: Could not resolve module "@parcel/core" from ".../node_modules/@parcel/resolver-default/node_modules/@parcel/fs/lib/index.js"
```

This is an issue with older versions of NPM. If you update to the latest versions of Node/NPM, it should solve this issue.

I recommend using [NVM](https://github.com/nvm-sh/nvm) (Node Version Manager), which lets you install and hop between multiple versions of Node/NPM. This is really convenient, since different projects have different Node version requirements.

If you're a windows user, you'll need to [set up WSL](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup#windows-setup) in order to take advantage of NVM.

### Audit warnings

When you first run `npm install`, you'll likely notice some warnings, including some pretty scary-sounding ones about vulnerabilities:

![Screenshot of a terminal output showing “2 high severity vulnerabilities”](../../images/03_project_wordle_03_04_screenshot_of_a_terminal_output_showing_2_high_severity_vulnerabilities.png)

**Here's the good news:** No action is required. There aren't any actual vulnerabilities, and this scary message is a false alarm.

NPM will do a security audit when installing dependencies, but the audit process is deeply flawed right now for React developers, to the point that it's completely untrustworthy.

99% of the dependencies we're installing will only ever run on our local development machine. They won't be included in our final bundles, or shipped to the end user. And so the actual risk of a vulnerability making it into our applications is negligible.

If you're curious to learn more, you can read a [deep dive about NPM audit](https://overreacted.io/npm-audit-broken-by-design/) by React core team member Dan Abramov.

## Viewing the README

For the projects in this course, **the `README.md` is your home base.** It includes instructions for each exercise, and includes helpful GIFs that show the expected result.

If you use VS Code as your editor, I *strongly* suggest using its built-in markdown renderer:

In addition to the helpful formatting, this view allows you to *see the images*, which is critical.

The command we want is `Markdown: Open Preview`. To enter this command, open the Command Palette by pressing ⌘ + Shift + P.
