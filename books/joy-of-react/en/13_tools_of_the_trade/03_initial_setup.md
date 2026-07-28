# Initial Terminal Setup

The terminal included with your operating system is sufficient for React development. An editor's integrated terminal is also convenient because it opens beside the project files. Themes, fonts, and prompt decorations can improve comfort, but they do not change how commands work.

## Choose a shell deliberately

Most JavaScript documentation shows commands written for a POSIX-style shell such as Bash or Zsh. PowerShell can run Node.js tools just as well, but shell-specific features such as environment-variable assignment and command chaining use different syntax.

On Windows, choose one consistent environment:

- Use PowerShell and translate shell-specific examples when necessary.
- Use Windows Subsystem for Linux (WSL) when the project depends on Linux tools or needs behavior close to a Linux deployment environment.

Files inside WSL and files on the Windows host can have different path and permission behavior. Keep a WSL project in the Linux filesystem when Linux tool performance and semantics matter.

## Run a harmless first command

Open a terminal and enter:

```sh
echo "hello world"
```

The shell splits the line into a command, `echo`, and an argument, `"hello world"`. Quotes keep whitespace inside a single argument. The command writes its argument and then exits, so a new prompt appears.

Documentation sometimes prefixes commands with `$` to represent the prompt:

```text
$ npm install
```

Type only `npm install`; the `$` is not part of the command. Likewise, do not copy the resulting output back into the shell.

Before following setup instructions, check which shell and directory you are using:

```sh
pwd
echo "$SHELL"
```

`echo "$SHELL"` is useful in many POSIX environments, but it is not a universal shell detector. On Windows PowerShell, the prompt and `$PSVersionTable` identify the environment. What matters is knowing which syntax the current shell accepts.
