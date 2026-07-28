# Initial Setup

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.01-initial-setup

Alright, so there's two things we need to do before anything else.

First, we need some terminal software. This is the application that runs the command-line environment.

Just about every operating system will come with a built-in terminal, like macOS' Terminal.app, or Windows' Command Prompt. These applications work, but they're pretty underwhelming. Most developers opt to use something else.

The choice of terminal application isn't *super* important, as long as you're using something modern. That said, I have two main recommendations:

1. Hyper
  
  . Hyper is a modern, multi-platform terminal application. It's beautiful, and comes with some handy modern features, like the ability to split into multiple panes.
2. If you use VS Code as your code editor, VS Code comes with a powerful, modern terminal built in. This is nice, since it means your code and terminal can run side-by-side in the same application. You can pop open the terminal in VS Code by selecting
  
  View
  
  →
  
  Terminal
  
  .

There are many other valid options. For a long time, I used [iTerm2](https://iterm2.com/) on macOS. I've also heard good things about the modern [Windows Terminal](https://www.microsoft.com/en-us/p/windows-terminal/9n0dx20hk701). If you already have a terminal application you're happy with, there's no need to change!

Now, the terminal application is only half of the equation. We also need to make sure we're running the right *shell language*.

When we type a command into the terminal and press “enter”, that command will be interpreted by the shell language. It's essentially the environment running within the terminal application.

The most popular shell language is **Bash**. When you see command-line instructions online, it's likely that the instructions are assuming Bash. This is the default shell language used by most Linux distributions.

Modern macOS versions ship with **Zsh** instead of Bash, but Zsh is very similar: it's part of the same "family", and shares almost all of the same commands. For our purposes, they can be used interchangeably.

If you're using either Linux or macOS, you're good to go. Your computer is already using an "industry standard" shell language. If you're using Windows, however, we have a bit of work to do.

> A helpful analogy
>
> Have you ever popped open the developer console in your web browser to run some arbitrary JavaScript code?
>
> ![Screenshot of the Chrome developer tools' console tab, showing a couple of basic JS statements being executed](../../images/13_tools_of_the_trade_03_01_screenshot_of_the_chrome_developer_tools_console_tab_showing_a_couple_of_basic_j.png)
>
> In this case, the application is Chrome, and the language is JavaScript. Chrome provides the command-line interface, but when we run commands, those commands are interpreted using JavaScript.
>
> It's the same setup when it comes to the terminal. A terminal application like Hyper might be running the Bash shell language. Unlike web browsers, however, terminal applications can switch between multiple shell languages!

## Windows setup

Bash is a Linux-based shell language, and it won't run natively in Windows. Windows does have a built-in terminal that supports several shell languages, but unfortunately, Bash isn't one of them. Windows is an entirely different cinematic universe.

Fortunately, Windows now comes with the ability to install and run Linux as if it were any other application. This is known as *Windows Subsystem for Linux*, commonly abbreviated to WSL.

Here's a tutorial that runs through the steps required:

- How to install and use Zsh in Windows 10
  
  .

I ran through these steps myself, and while it's definitely a bit of work to get it set up, I think it's absolutely worth it.

**I highly recommend using WSL, if you’re a Windows user.** For better or worse, most developers in the JavaScript ecosystem use Linux or macOS (which have a shared history and are quite similar, under the hood). As a result, you're more likely to run into confusing bugs on Windows. WSL lets you have the same developer experience as Linux/macOS devs, on a Windows machine!

Once it's set up, you'll be able to configure your terminal application to use Bash or Zsh. You can learn how to configure Hyper to use Zsh in this [lovely blog post](https://maggieappleton.com/aesthetic-commands) from Maggie Appleton.

> Terminal emulators
>
> The instructions above allow us to use the Bash or Zsh shell languages by running Linux within our Windows operating system. This is the best solution, since it's the real deal.
>
> That said, if you run into problems getting WSL set up, there is another potential option: terminal emulators.
>
> A “terminal emulator” is a Windows application that re-implements the commands found in Bash or Zsh. It may not be 100% identical to true Bash, but it's a lot closer than Windows Powershell.
>
> Here are the two terminal emulators I've heard good things about:
>
> - Cmder
> - Git Bash
>
> Ultimately, I still recommend using WSL, if at all possible. It's the best way to make sure we don't run into Windows-specific issues. But this might be an acceptable alternative.

## Our first command

When you first open the terminal application, you're met with this rather unhelpful interface:

![A terminal application showing a default prompt](../../images/13_tools_of_the_trade_03_02_a_terminal_application_showing_a_default_prompt.png)

Your terminal will likely look a bit different, based on your operating system / terminal application / shell language. Ultimately, however, you'll probably be looking at a single line of text, and a bunch of empty space.

The single line of text is known as a *prompt*. It's called a “prompt” because it's waiting for you to provide some sort of instruction.

For our first command, enter the text `echo "hello world"` and press enter:

![Running the 'echo' command, repeating a short string](../../images/13_tools_of_the_trade_03_03_running_the_echo_command_repeating_a_short_string.png)

The syntax is a bit different, but you can think of commands like built-in JavaScript functions. The `echo` command is very similar to the `console.log` function in JavaScript.

Like functions, commands take arguments. In this case, `echo` takes a single argument, the string to output.

When we press “enter”, the command is immediately executed, and our value is logged. A fresh prompt is rendered below, to let us know that it's ready to receive the next instruction.

And just like that, you've run your first terminal command!

> Skip the “$”!
>
> When reading installation instructions for an NPM package, you'll often see things like this:
>
> ```null
> $ npm install some-package
> ```
>
> If you try and run this entire bit of text, you'll get an error. This is because the dollar sign (`$`) isn't meant to be included. You're meant to type everything *after* the dollar sign.
>
> Why would the installation instructions include a random symbol that isn't actually part of the command!? Well, in the Bash shell language, `$` is the "prompt character", shown to indicate that the terminal is ready to receive a command.
>
> When shown in installation instructions, it's meant to indicate "Hey, this is a command which should be run in the terminal!"
>
> Even though `$` isn't actually used as the prompt character in many modern shell languages like Zsh, the symbolism lives on, like how the “save” icon is a floppy disk () even though we haven't used floppy disks in decades.
