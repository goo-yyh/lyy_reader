# Building for Production

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.03-building

Throughout this course, we've been talking about the difference between “development mode” and “production mode”.

In “development mode”, React and Next are both optimized for the *developer experience*. We get things like:

- Better error messages.
- Improved integration with the React developer tools
- React Strict Mode
  
  , helping us catch edge-case issues by doing things like running our effects twice.

By contrast, “production mode” is optimized for the *user experience*. Essentially, it's a slimmed-down mode focused on performance. The JS bundles become *way* smaller, and React's render performance becomes *much* better.

Occasionally, it's worth checking to see how our application performs in “production mode”. This will give you a much more accurate picture of what it's like to use your application.

In this lesson, we're going to talk about how to build our applications for production, and how to run the production build locally.

Video Summary

This video shows how to build our `sample-next-app` from the previous lesson for production.

First, interrupt your dev server. Funky things will happen if you try to run a build while the dev server is still running.

Then, run this command:

```bash
$ npm run build
```

This will generate all of the files needed to serve our application in production. The JSX will be compiled into JS, individual files will be bundled into logical chunks, and the routes themselves will be created.

You should see some output like this:

![Screenshot of build output](../../images/08_full_stack_react_22_01_screenshot_of_build_output.png)

We can ignore the second table; it refers to the legacy “pages” router, which is currently only being used for the 404 page (I imagine this route will be moved over to the newer App Router soon).

Each row is a different route. We see the home route (`/`) is a 5kb file with 82kb of required JS. The `/about` route is smaller, since there isn't much content, and it requires a bit less JS (since it isn't using `next/image` or `next/font`).

These files get generated within the `.next` directory. This directory is essentially Next's workspace. It generates files as-needed, both for the dev server and the production build. This is why we can't have a dev server running while we do a build: it winds up overwriting important files!

If we spelunk in this directory, we can find the HTML files associated with both of our routes, but we can't exactly open them. We need to run a Next server which will serve the files and do any dynamic work required.

We can do that with the following terminal command:

```bash
$ npm run start
```

This will launch a new server, similar to `npm run dev`. It even defaults to the same port!

Unlike the dev server, however, this is a *production* server. It uses the production version of React and Next. This means it's much more representative, in terms of bundle sizes and runtime performance.

It also doesn't have a hot reloader; if we make any changes to our code, we need to interrupt the server, re-run the build, and re-run the server.

And so, it's too high-friction to use for our general workflow, but knowing how to build and run a local production server can be really useful when doing performance testing, or trying to get a more accurate perception of how the app runs. This is the lowest-friction way to check it out!

> Video skipped.

To summarize the most important bits:

- You can generate a production build by running
  
  npm run build
  
  .
- You can run a local production server by running
  
  npm run start
  
  .
- Take care to stop your dev server before running either of these commands.

## Port conflicts

Both the development server and the production server default to running on port 3000.

The development server is flexible. If port 3000 is taken, it'll try 3001. Then 3002. It keeps going until it finds an available one:

![Terminal screenshot showing a dev server that eventually starts on port 3003](../../images/08_full_stack_react_22_02_terminal_screenshot_showing_a_dev_server_that_eventually_starts_on_port_3003.png)

The production server, annoyingly, is not as flexible. It'll complain if something is already running on the default port:

![Terminal screenshot showing an error: listen EADDRINUSE: address already in use.](../../images/08_full_stack_react_22_03_terminal_screenshot_showing_an_error_listen_eaddrinuse_address_already_in_use.png)

If something else is already running on port 3000, the process throws an error, rather than trying the next available port.

As mentioned, you want to stop the dev server before starting a production server, and so this won't be an issue if you're only working on a single project. But if you work on *multiple* projects at the same time, you'll run into this issue.

For example, when I'm working on this course platform, I run the dev server on port 3000. Then, I start my blog, which runs on port 3001. If I want to check how my blog runs in production, I'll kill the blog's dev server, but the course platform is still running on 3000.

Fortunately, there's a workaround:

```json
// package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "start:local": "next start -p 4004",
    "lint": "next lint"
  },
}
```

I've created a new NPM script, `start:local`. It does the same thing as the standard `start` script, but it specifies a custom port using the `-p` flag. In this case, I've chosen port 4004, but in practice, I pick a different number for each project, to avoid conflicts.

**Why not edit the existing `start` script?** As we'll cover in the next lesson, the `start` script will also be used when we deploy the site, on the server. If we edit this script, we might break our deployments. So it's better to create a separate script we can use exclusively on our local machines.
