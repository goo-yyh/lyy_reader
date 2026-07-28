# Navigating the File System

Shell commands run relative to a **current working directory**. Confirming that directory before installing packages, running scripts, or changing files prevents many avoidable mistakes.

These commands cover the core navigation workflow:

```sh
pwd
ls
cd projects
pwd
```

- `pwd` prints the current directory.
- `ls` lists its contents.
- `cd path` changes the current directory.

Paths can be **absolute**, beginning at the filesystem root, or **relative**, beginning at the current directory:

```sh
cd /Users/alex/projects/reader
cd projects/reader
```

Several path segments have special meanings:

- `.` means the current directory.
- `..` means the parent directory.
- `~` is expanded by common POSIX shells to the current user's home directory.
- `/` separates path segments on POSIX systems; Windows-native paths commonly use `\`.

You can combine segments instead of moving one directory at a time:

```sh
cd ~/projects/reader/src/components
cd ..
cd -
```

`cd ..` moves to the parent. In common POSIX shells, `cd -` switches back to the previous directory.

Quote paths that contain spaces or characters the shell might interpret:

```sh
cd "Design Projects/reader app"
```

Use Tab completion instead of typing long paths from memory. Type the first few characters and press Tab; the shell completes a unique match or shows the available choices. Completion reduces spelling mistakes and also confirms that the path exists.

Relative imports use the same `.` and `..` idea, but they are resolved by the JavaScript module system from the importing file, not from the terminal's working directory:

```js
import Button from '../Button.js';
```
