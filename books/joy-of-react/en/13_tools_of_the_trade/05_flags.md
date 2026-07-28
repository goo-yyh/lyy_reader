# Flags

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.03-flags

Earlier, I said that commands in Bash/Zsh are like functions in JavaScript. The analogy breaks down a bit when it comes to *flags*.

Flags are modifiers that tweak the behaviour of commands in predefined ways.

For example, let's look at the `rm` command. This command allows us to delete individual files:

![Running 'rm theme-song.mp3', and then running 'ls' to show that the file was deleted.](../../images/13_tools_of_the_trade_05_01_running_rm_theme_song_mp3_and_then_running_ls_to_show_that_the_file_was_deleted.png)

We don't get any sort of confirmation, but if we check, the `theme-song.mp3` file has indeed been deleted.*

> Proceed with caution!
>
> Before we go any further, I should warn you: terminals can be pretty unforgiving.
>
> The `rm` command doesn't have an "Are you sure?" confirmation prompt. And there's no undo. When you delete a file with `rm`, it doesn't go to the recycle bin / trash can. It's **permanently and irrevocably deleted**.*
>
> This is a common theme with the terminal. There aren't many safety mechanisms. So please, **be very careful when using commands like “rm”!**

If you try and use the `rm` command on a directory, you'll get an error:

![Running the 'rm' command on a directory, and getting an error](../../images/13_tools_of_the_trade_05_02_running_the_rm_command_on_a_directory_and_getting_an_error.png)

By default, `rm` can only remove individual files, but we can change this rule with the `r` flag:

![Running the 'rm' command with the 'r' flag, and successfully deleting the directory](../../images/13_tools_of_the_trade_05_03_running_the_rm_command_with_the_r_flag_and_successfully_deleting_the_directory.png)

The `r` flag stands for “recursive”. It will delete everything inside the `stuff` directory, anything inside the directories inside the `stuff` directory, anything inside directories inside the directories inside the `stuff` directory, and so on.*

You might also run into some file permission issues. For that reason, the `f` flag (Force) is commonly used as well. We can group multiple flags with a single dash, like this:

![Running the 'rm' command with the 'r' and 'f' flags](../../images/13_tools_of_the_trade_05_04_running_the_rm_command_with_the_r_and_f_flags.png)

Flags take many shapes and sizes. By convention, it's common for flags to have a short form (eg. `-f`) and a long form (`--force`). The long form typically uses two dashes, and uses whole words instead of individual letters.

Let's look at one more example. the `ls` command we saw earlier is commonly called with two flags:

- The
  
  l
  
  flag, “long”, which prints the directory contents in a detailed list with metadata.
- The
  
  a
  
  flag, "all", which'll include hidden files and directories.

This changes the output considerably:

![Running 'ls -la'. A detailed list is shown, along with hidden files and folders.](../../images/13_tools_of_the_trade_05_05_running_ls_la_a_detailed_list_is_shown_along_with_hidden_files_and_folders.png)

There's a lot of noise here, including the ridiculously-obfuscated permission glyphs. But some of the metadata, like the dates that show when a file was last updated, can be useful!

> The manual
>
> In order to learn more about commands, you can use the `man` command (short for “manual”) to pull up the built-in documentation for it:
>
> ![Running the 'man' command to view 'ls' documentation](../../images/13_tools_of_the_trade_05_06_running_the_man_command_to_view_ls_documentation.png)
>
> I'll warn you now, the `man` documentation is dense and often hard to parse. But it can still be useful to learn what flags are available for certain commands.
>
> In some cases, the file will open in your default text editor, but often it'll open “in-terminal”, as shown in this image. This uses a program known as `less`.
>
> To scroll the document in `less`, use the up/down arrow keys. On modern versions of macOS, you can also use the mousewheel to scroll, though this may lead to buggy behaviour on other platforms.
>
> You can also press `h` to view the help page, to understand how to use `less`.
>
> When you're finished, press `q` to quit. It should restore the typical terminal view.
