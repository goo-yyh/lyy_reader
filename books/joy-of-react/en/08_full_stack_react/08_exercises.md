# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.02-initial-exercises

Alright, let's get some hands-on practice!

**The exercises in this module work a bit differently.** We can't use the typical embedded playground because Next.js is a full-stack framework, and we need a server!

Instead, you'll be given two options for most of the exercises in this module:

1. Local development, on your machine
2. Online, using CodeSandbox

### Local Development

Option 1 is to download the code onto your computer and run a local development server.

Fortunately, this process is quite similar to the one we followed when running a local dev server in the [Wordle](https://courses.joshwcomeau.com/joy-of-react/project-wordle) and [Toast Component](https://courses.joshwcomeau.com/joy-of-react/project-toast) projects.

Here's the flow:

1. Download the code from Github, either by forking the repository, or downloading a
  
  .zip
  
  file. A link will be provided for each of the exercises below.
2. cd
  
  into the newly-created folder that contains all of the files.
3. run
  
  npm install
  
  to install all of the dependencies.
4. run
  
  npm run dev
  
  to start a local development server.

For a more detailed runthrough of these steps, it might be helpful to refer to the [“Local Development” instructions 👀](https://courses.joshwcomeau.com/joy-of-react/project-wordle/03-dev-server) from the Wordle project. That project uses Parcel, not Next.js, but the local development instructions are the same.

> Minimum Node version
>
> Next.js requires at least **Node 18.18** to work correctly. If you try to run these projects with a lower version of Node, you'll likely run into cryptic / hard-to-decipher error messagers.
>
> You can check your current version of Node using the terminal command `node -v`. If the value is less than 18.18, you'll want to upgrade Node to the [current LTS (Long Term Support) version](https://nodejs.org/en).

### Running on CodeSandbox

For Option 2, you'll need to [sign up for a free account](https://codesandbox.io/signin) with CodeSandbox in order to make any edits.

I should also warn you, you might run into some issues with CodeSandbox. It uses a VM to run Node.js in the browser, which is an incredible accomplishment, but may still have some kinks.

If you run into any issues with CodeSandbox, you can always run the code locally instead.

> Viewing your edits on CodeSandbox
>
> In order for your edits to become viewable in the preview window, you need to either:
>
> - Save the file using the “Save” shortcut (
>
>   ⌘
>
>   +
>
>   S
>
>   )
> - Click outside the code editor, so that it loses focus.
>
> Performing one of these actions should should re-compile the application and update the preview.
