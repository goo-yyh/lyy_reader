# Tools of the Trade

![Tools of the Trade cover](../../images/13_tools_of_the_trade_01_cover.png)

A React application is more than its components. The editor changes source files, the shell launches programs, Node.js runs development tools, a package manager installs dependencies, and build tools turn modules and assets into something a browser can load.

You do not need to memorize every tool. You do need a mental model that helps you locate a problem:

- **Terminal and shell:** accept commands, manage processes, and provide environment variables.
- **Node.js and package manager:** run JavaScript outside the browser and install declared dependencies.
- **Project scripts:** give the team stable names for common tasks such as development, testing, and building.
- **Formatter and linter:** automate style and detect suspicious code.
- **Compiler and bundler:** transform syntax, follow the module graph, and prepare production assets.
- **Framework:** coordinates routing, rendering, data loading, and deployment conventions.

The following chapters build that model from the command line upward. Each tool is described by the problem it solves, the inputs it consumes, and the output or process it produces. When debugging, follow the same path: read the command, identify which program failed, and inspect the first useful error rather than treating the entire toolchain as one black box.
