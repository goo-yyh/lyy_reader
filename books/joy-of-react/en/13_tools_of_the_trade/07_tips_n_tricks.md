# Practical Shell Techniques

Small shell habits make repeated development tasks faster and safer.

## History and editing

Use the Up and Down arrows to revisit commands. In Bash and Zsh, **Ctrl+R** starts a reverse search through history; type part of a previous command and keep pressing Ctrl+R to move through matches. Edit the recalled command before running it rather than assuming it is still correct for the current directory.

`clear` or **Ctrl+L** clears the visible shell area without deleting history or stopping a running process:

```sh
clear
```

Tab completion works for paths and, depending on shell configuration, commands, options, and Git branches.

## Combining commands

Shell operators express relationships between processes:

```sh
npm install && npm run dev
npm run build || echo "build failed"
npm run lint; npm run test
```

- `A && B` runs `B` only if `A` succeeds.
- `A || B` runs `B` only if `A` fails.
- `A; B` runs `B` after `A` regardless of success.

Use the operator that matches the dependency between tasks. For deployment or Git operations, inspect each result instead of constructing a long chain that hides where a failure occurred.

Pipes connect one program's standard output to another program's standard input:

```sh
npm ls --depth=0 | less
```

Redirection writes output to a file. `>` replaces the file; `>>` appends:

```sh
npm run build > build.log 2>&1
```

In a POSIX shell, `2>&1` sends standard error to the same destination as standard output. Redirection syntax differs in other shells, so verify it before handling important files.

## Multiple sessions and reusable tasks

Keep a long-running development server in one terminal session and use another for tests, Git, or package commands. Tabs, split panes, and an editor's integrated terminal all provide independent shell sessions.

Aliases are useful for personal navigation shortcuts, but project commands belong in package scripts or checked-in scripts so every contributor and CI uses the same behavior. Document any required environment variables instead of relying on hidden personal shell configuration.

To open the current directory in a graphical file manager, common commands include `open .` on macOS, `explorer.exe .` on Windows or WSL, and `xdg-open .` on many Linux desktops.
