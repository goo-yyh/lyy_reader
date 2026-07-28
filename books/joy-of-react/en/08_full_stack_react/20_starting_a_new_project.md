# Starting a New Project

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.01-creating

Video Summary

My go-to utility for starting new Next projects is [create-next-app](https://www.npmjs.com/package/create-next-app).

This tool is an NPM package produced and maintained by the Next team. This is the official way to bootstrap new Next projects.

You can install it as a global dependency, but I prefer to use the npx utility:

```bash
$ npx create-next-app
```

This utility is built right into NPM. It will automatically download any missing dependencies, and will execute the package.

When you run this code, you might be prompted to install the `create-next-app` package. Press "Enter" to acknowledge this.

create-next-app will then ask you a bunch of questions, to figure out the configuration for your project. Depending on when you're watching this, the questions might be slightly different.

Here are my answers:

![my answers for the npx utility: No to TypeScript, yes to ESLint, No to Tailwind, Yes to “src” directory, Yes to App Router, and No to customized import aliases](../../images/08_full_stack_react_20_01_my_answers_for_the_npx_utility_no_to_typescript_yes_to_eslint_no_to_tailwind_yes.png)

Check out the video for my commentary around why I chose these specific answers.

After answering the final question, create-next-app will create all of the files and install the NPM dependencies. You should be all set!

The structure should feel familiar: I've been using this exact tool to create all of the Next projects we've seen so far!

That said, it can be a little overwhelming: there are lots of configuration files, things like `.eslintrc`, `jsconfig.json`, and `next.config.js`. My recommendation is to not worry about them too much. I learned about the configuration options organically, often from having a specific problem and learning on StackOverflow that the solution is to tweak the config file.

> Video skipped.

You can learn more about create-next-app [on NPM](https://www.npmjs.com/package/create-next-app).

> Pre-requisites
>
> This video assumes that you already have Node/NPM installed, and that you're comfortable using the command line. If you're feeling confused by this video, check out these resources from the “Tools of the Trade” reference module:
>
> - The Terminal
> - Node.js and NPM
