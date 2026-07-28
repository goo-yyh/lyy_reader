# Interrupting Processes

Development servers, test watchers, and file watchers are intentionally long-running. While one occupies the foreground, the shell cannot show a new prompt in that terminal session.

Press **Ctrl+C** to request that the foreground process stop. On POSIX systems this normally sends an interrupt signal (`SIGINT`). A program may handle the signal to close files or network connections before exiting, so shutdown is not always instantaneous.

If Ctrl+C does not work:

- Read the program's output; interactive tools may define their own quit key.
- Give a graceful shutdown a moment to finish.
- Use another terminal to inspect or terminate the specific process.
- Close the terminal session only as a last resort, because abrupt termination can skip cleanup.

**Ctrl+D** is different: at an empty POSIX-shell prompt it sends end-of-file, which commonly exits the shell. It is not a stronger form of Ctrl+C. **Ctrl+Z** usually suspends a POSIX foreground process rather than ending it; `fg` can bring that job back. Job-control details vary by shell and operating system.

Some commands open a full-screen editor or pager. In Vim, press Escape, type `:q!`, and press Enter to quit without saving; use `:wq` to save and quit. In common pagers such as `less`, press `q`.

After stopping a server, confirm that the prompt has returned and read any final error or cleanup message before restarting it.
