# Code Editor

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/02-code-editor

Alright, let's talk code editors!

By far, the most popular editor used by React developers is [Visual Studio Code](https://code.visualstudio.com/), commonly abbreviated to VS Code.

It's a cross-platform editor, and can be downloaded [on its homepage](https://code.visualstudio.com/).

## Extensions

Extensions are community-developed plugins that extend the editor in some way.

Here's a complete list of every extension I have installed:

- For syntax highlighting, I use the Material theme, Ocean variant. Unfortunately, this VS Code theme has been
  
  removed from the platform
  
  .
- Prettier
  
  — Adds support for Prettier formatting. We'll talk about Prettier
  
  later in this module
  
  as well.
- ESLint
  
  — Adds support for ESLint warnings and errors. We'll talk about ESLint
  
  later in this module
  
  .
- styled-components
  
  — Adds syntax highlighting support for styled-components, a CSS-in-JS solution.
- MDX
  
  — Provides syntax highlighting for MDX files. MDX is a language that fuses Markdown and React. I use it in my blog and in this course platform. You can probably skip it.

> That's it??
>
> Many developers are surprised to see that I don't have a larger list of extensions.
>
> American filmmaker Max Joseph has a quote I'd like to share:
>
> > Gear is the ultimate procrastination
>
> This quote is about filmmaking, but I think it applies very well to software development.
>
> It's natural for us to want to optimize our setup, to become as efficient and productive as possible. It intuitively makes sense that a small investment of time now will save tons of time later.
>
> In my experience, though, **this hasn't really been the case.** It takes longer than we think to get used to these tools, and they tend to save less time than we imagine they will. They distract us from the stuff we *should* be doing: writing code! Plus, every new plugin we add is a new point of failure, a thing that can break.
>
> Swedish software developer MPJ has a [fantastic YouTube video](https://www.youtube.com/watch?v=dIjKJjzRX_E) on this subject. Seriously, if you're thinking that I must be wrong, that editor plugins are essential for productivity, I hope you'll watch this video in full. I saw it when it first came out, all the way back in 2016, and I still think about it every now and then, when some fancy new editor plugin catches my eye.

## Opening the project in VS Code

It's possible to open individual files in VS Code, but it's much more practical to open an entire project at once, by loading all files in its directory.

This can be done through the terminal by `cd`-ing into the project directory and running:

```
code .
```

The `code` command will open a specified file or directory in VS Code. As we saw in [the “Navigation” lesson](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.02-navigation), the dot character (`.`) refers to the current directory.

If you're using macOS, you'll need to [do a bit of work](https://code.visualstudio.com/docs/setup/mac) to enable the `code` command.
