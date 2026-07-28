# Arguments, Options, and Help

A command line usually contains a program name followed by arguments. Some arguments are **operands**—the files or values to act on—while others are **options** that change the program's behavior:

```sh
ls -a
ls --all
node --version
```

Short options commonly use one dash and a letter; long options commonly use two dashes and a word. Some programs allow compatible short options to be grouped, so `ls -la` can mean the same thing as `ls -l -a`. These are conventions, not universal grammar: each program defines its own interface.

An option may also consume a value:

```sh
npm run test -- --watch
```

Here, the first `--` tells `npm` to stop interpreting options and forward the remaining argument to the `test` script. Many command-line programs use `--` to mark the end of options, which is also useful when an operand begins with a dash.

Before guessing, ask the program for its own documentation:

```sh
node --help
npm help
man ls
```

`--help` is common and usually concise. `man` opens a system manual on POSIX systems; press `q` to leave the usual pager. Official documentation remains the best source for program-specific behavior.

## Destructive commands

File-removal commands can bypass the desktop trash and may not ask for confirmation. Recursive and “force” options expand that risk. Before any destructive command:

1. Run `pwd` and inspect the target path.
2. List or preview the exact files when the tool supports it.
3. Prefer version control, backups, or a recoverable trash operation.
4. Avoid commands copied from an untrusted source.

Options are powerful precisely because they can change safeguards. Read them before combining them.
