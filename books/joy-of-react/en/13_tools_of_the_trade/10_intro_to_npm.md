# Intro to NPM

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/03.01-npm

NPM stands for “Node Package Manager”. It's a command-line tool that allows developers to download and manage dependencies. It comes bundled with Node.js, so you don't need to install anything. You get it for free by installing Node.js.

The term "NPM" can also refer to the *NPM repository*, a library of over a million public JavaScript packages.

When a new version of React is released, the React developers publish it to the NPM repository. Then, developers like you and me can install or update our projects using the NPM command-line tool.

Let's talk about how to use the NPM command line tool.

> Other CLI tools
>
> When it comes to the NPM repository, there really isn't any competition. Pretty much everyone fetches their packages from the NPM repository.*
>
> When it comes to the CLI tool, however, there are several competitors.
>
> The most popular is called [Yarn](https://classic.yarnpkg.com/en/docs/cli/). It's essentially an alternative way to interface with the NPM repository.
>
> Yarn rose to prominence by offering faster speeds and a more secure experience. In the years since, however, NPM has closed the gap, and offers many of the same features. Yarn, meanwhile, has adopted an advanced technology that isn't compatible with all NPM packages.
>
> To keep things simple for us, we'll stick with the NPM CLI.

## Manifest files

Every project that uses NPM will have a central manifest file called `package.json`. Here's a quick example:

```json
{
  "name": "my-project",
  "scripts": {
    "dev": "parcel public/index.html",
    "build": "parcel build public/index.html",
  },
  "dependencies": {
    "react": "18.2.0",
    "react-dom": "18.2.0",
  }
}
```

The relevant thing here is the `dependencies` object. This file tracks which dependencies we've downloaded from the NPM repository. In this example, we've downloaded the `react` package version 18.2.0, as well as `react-dom` version 18.2.0.

We can create a new `package.json` file by running the following command:

```
npm init
```

You'll be asked some questions. The answers don't really matter, and can easily be changed later. You can skip the questions by calling with a flag: `npm init -y`.

**Depending on your tooling setup, you may or may not have to do this.** With Parcel, we do need to provide our own `package.json`. With Next.js (discussed in Module 6), this file is created for us automatically.

## Installing dependencies

Once you have a `package.json` file, you can add a new dependency with the `npm install` command:

```
npm install some-package-name
```

When you run this command, the `npm` command-line tool will search the NPM repository for a package called `some-package-name`. If it exists, the latest version of that package will be downloaded.

Unlike applications on your computer, **NPM dependencies are project-specific.** They aren't installed globally, they're downloaded into a local directory within the project called `node_modules`. In other words, dependencies aren't shared between projects. If you have 5 projects that all use React, you'll have 5 copies of the React dependency on your machine.

In addition to downloading the package, this command will also update the project's `package.json` file, so that this dependency is tracked.

You can install multiple dependencies at once by space-separating them. For example, with React, we need two distinct packages (`react` and `react-dom`), so we can do it like this:

```
npm install react react-dom
```

> devDependencies
>
> The `package.json` manifest makes a distinction between “dependencies” and “devDependencies”.
>
> A “devDependency” is a dependency that is used exclusively by the developer, but isn't shipped to the end user. For example, Babel is generally a devDependency, since it helps *generate* the final bundles, it isn't included *in* the bundles.
>
> **This distinction doesn't really matter, though.**
>
> It's helpful to remember that NPM and Node are primarily tools to build servers and API backends. In those contexts, it actually is important to distinguish between them, since it'll control which dependencies are downloaded to which computer.
>
> From a front-end context, though, Node isn't the one deciding which dependencies get shipped to the end user. That's all decided by tools like Webpack, and Webpack doesn't care about our `package.json` configuration.
>
> **Here's my advice:** Install everything as a dependency. Don't fuss with devDependencies at all. Your bundles will be the exact same size either way, there is zero practical effect.

## Reinstalling dependencies

Every now and then, things get kinda funky.

If you're experiencing weird bugs that don't make any sense, it can be helpful to blow away all of the third-party code and re-install it. This is the JavaScript version of "did you try turning it off and on again?".

Here's the good news: because we're storing information about the dependencies in `package.json`, we can always fetch fresh copies from the NPM repository.

First, delete the `node_modules` directory from the command line:

```
rm -rf node_modules
```

Then, reinstall them with the following command:

```
npm install
```

The `npm` command-line tool will see that there are a bunch of dependencies listed in the `package.json` manifest, and that none of them are actually available. And so it'll create a new `node_modules` directory and download fresh copies of every listed dependency into it.

## Lockfiles

As you install dependencies, a new file will be created/updated: `package-lock.json`.

This is known as a *lockfile*. It will “lock” all of the dependencies in a project to a specific version.

This is a really important thing when working in a team. It guarantees that every developer on the team will have the exact same code in their `node_modules` folder. It produces a more-consistent experience between developers.

This might seem a bit strange… after all, aren't we *already* tracking the versions we use in our `package.json` file? Why do we need a second file to track this??

The lockfile is necessary for two reasons:

1. The versions in
  
  package.json
  
  often have some “wiggle room”. They aren't always exact matches to a specific version (eg.
  
  18.1.2
  
  ). In general, they match against major versions (eg.
  
  18.x
  
  ).
2. Our
  
  package.json
  
  only lists the
  
  direct dependencies
  
  used by our project, not any sub-dependencies.

For example, when you install `react` and `react-dom`, you'll actually wind up downloading several other NPM packages, including:

- js-tokens
- loose-envify
- object-assign
- scheduler

These packages are used internally by `react` and `react-dom`.

This can go many levels deep. For example, that `js-tokens` package has its own set of ~10 dependencies. You might only install 5 or 10 top-level dependencies, and wind up with *hundreds* of packages in your `node_modules` folder. `package.json` doesn't track sub-dependencies at all.

If you use a version control system like Git, you'll want to make sure that the lockfile is tracked. That way, when another developer installs the project on their local machine, it'll include the lockfile, and they'll wind up with the exact same dependencies.

> Lockfiles are like Betta fish
>
> Other CLI tools also have lockfiles. Yarn was actually the tool that introduced the idea: if you use Yarn, you'll wind up generating a local `yarn.lock` file. It serves the same purpose — locking the versions for every dependency in the dependency tree — but uses a different internal structure.
>
> Both Yarn and NPM work great, and I can't think of any significant differences between them (by *significant*, I mean *things you would actually notice as a developer*). **The most important thing is to pick one and stick with it.**
>
> If you alternate between NPM and Yarn, you'll wind up with `package-lock.json` *and* `yarn.lock`. This is not good. Lockfiles are like Betta fish; they don't work well together. The whole point of a lockfile is to guarantee identical versions between installs, but with two separate lockfiles, you lose that guarantee; they might contain slightly-different versions, if they were generated at different times.
>
> That's why, in this course, we're sticking with NPM. It's not *better* than Yarn, but we need to pick one and stick with it, and I've chosen NPM.
