# The Terminal

A **terminal** is the window that displays text and forwards keystrokes. A **shell** is the program inside that window that parses commands. Bash and Zsh are common on macOS and Linux; PowerShell is common on Windows. The distinction matters because quoting, environment variables, and some commands differ between shells.

When the shell shows a prompt, it is ready for a command:

```sh
npm run dev
```

This command asks the `npm` program to run the project script named `dev`. If that script starts a development server, the process keeps the terminal session busy until it exits or is interrupted.

Every process has three pieces of context worth remembering:

- A **current working directory**, which determines how relative paths are resolved.
- An **environment**, containing values such as `PATH` and application configuration.
- An **exit status**: `0` conventionally means success, while a non-zero value means failure.

The shell locates executable programs using `PATH`, starts them as child processes, and displays their output. An error such as “command not found” therefore means something different from a JavaScript syntax error: the former occurred before the application even started.

Commands can modify files and contact remote services with your user permissions. Read unfamiliar commands before running them, verify the working directory, and avoid pasting secrets into command arguments because they can be saved in shell history or exposed to other processes.
