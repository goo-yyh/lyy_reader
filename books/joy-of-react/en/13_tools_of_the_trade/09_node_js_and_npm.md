# Node.js and NPM

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/03-node

The most foundational tool you need, in order to start working on local React projects, is [Node.js](https://nodejs.org/en/).

This surprises some people. Node.js is a *server* runtime, typically used to build back-end web servers / APIs. React is a front-end framework. Why on earth would we need Node??

Well, as we talked about [in Module 1](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02-jsx#compiling-jsx-into-javascript), React apps need to go through a compilation step, which transforms JSX into plain JavaScript. That process typically runs using Node.js.

As we'll learn, React developers rely on Node to help us out with all sorts of tasks. And so it's the very first thing we need to tackle.

## Installing Node

Node.js offers installers for Windows, macOS, and Linux. Head on over to the [Node.js Downloads page](https://nodejs.org/en/download/) and pick your platform.

In terms of version, I recommend using the “LTS” version. LTS stands for “Long-Term Support”. You'll be getting the newest version that the team is committed to maintaining. You'll run into fewer issues this way, compared to getting the very latest “bleeding edge” version.

> Node Version Manager
>
> Sometimes, projects will depend on specific versions of Node.js. Maybe you want to work on a 5-year-old abandoned project which only works on Node 10 and below.
>
> There are several tools which will let you install multiple versions of Node.js, and switch between them with a terminal command. I've personally used [nvm](https://github.com/nvm-sh/nvm) (abbreviation for Node Version Manager) for many years, and have no complaints.
>
> With NVM, you can switch between Node versions by running:
>
> ```bash
> # Switch to Node 16
> $ nvm use 16
> ```
>
> You can change which Node version is used by default, when starting a new terminal session, by running:
>
> ```bash
> # Use Node 16 by default
> $ nvm alias default 16
> ```

## Checking Node version

You can check which version of Node you're currently using by running `node --version` (or `node -v` for short).

This is useful in a few cases:

- You're wondering if you have Node installed or not (if you don't, you'll get an error)
- You installed it a while ago, and you want to know if it's up-to-date
- You use a version manager and aren't sure which one is “active”.

## Running Node locally

Once you've installed Node, you can open a Node interpreter in the terminal by running:

```js
node
```

This is similar to opening the “Console” in the developer tools. It's a place for you to quickly write and run some JavaScript.

This is useful for quickly testing out little ideas. I run `node` whenever I have some math to do; it's faster and easier than using a calculator application!

You can exit out of Node by pressing `ctrl` + `D`.
