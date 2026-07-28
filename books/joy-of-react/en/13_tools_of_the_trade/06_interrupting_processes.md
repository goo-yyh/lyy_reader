# Interrupting Processes

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/01.04-interrupting

Some processes are long-running, and will need to be interrupted.

For example, open your terminal application and try running the following command: `ping 8.8.8.8`.

The `ping` command will check the latency against a given IP address. It's useful for checking whether a given server is online or not. `8.8.8.8` is the IP address for Google's DNS server.

![Running 'ping 8.8.8.8'. The terminal fills up with results, showing that the pings come back after 30-45 milliseconds.](../../images/13_tools_of_the_trade_06_01_running_ping_8_8_8_8_the_terminal_fills_up_with_results_showing_that_the_pings_c.png)

Unlike the commands we've seen so far, `ping` is a long-running process. It never stops; by default, it'll keep pinging Google's DNS server until the end of time.

When we're satisfied with the results, we can interrupt it by holding Ctrl and pressing C. Even on macOS, where most shortcuts use the ⌘ modifier, we use Ctrl.

Another helpful command is Ctrl + D. This will end the current session. If Ctrl + C isn't working for some reason, Ctrl + D may work instead.

Finally, if all else fails, you can close the current tab/window. The shortcut depends on the OS and terminal application. Using Hyper on macOS, this is done with ⌘ + W.

> Exiting Vi / Vim
>
> Occasionally, you might find yourself editing a file using either Vi or Vim. These editors are notoriously difficult to quit; Ctrl + C won't help you here!
>
> To quit without saving, follow these steps:
>
> - Press
>
>   Escape
>
>   .
> - Press
>
>   :
>
>   . This should add a prompt at the bottom of the terminal.
> - Type
>
>   q!
>
>   and press Enter.
>
> If you'd like to save before quitting, you'd type `wq` (Write Quit) instead of `q!`.
