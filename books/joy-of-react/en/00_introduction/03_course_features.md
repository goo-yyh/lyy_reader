# Course Features

Source: https://courses.joshwcomeau.com/joy-of-react/00-introduction/03-course-features

*The Joy of React* is distributed exclusively through my custom-built course platform. There are several features that make it a bit distinct from other online courses.

## Code Playgrounds

Throughout this course, you'll discover interactive code playgrounds like this one:

> Keyboard navigation
>
> Quick note for folks who don't use a pointer device (eg. mouse, touchscreen): you can enter “editing mode” by focusing the code editor and hitting Enter. While in “editing mode”, the Tab key will be used to indent/dedent code.
>
> When you're finished editing the code, hit the Escape key. You should now be able to tab out of the editor.

**Changes that you make to the code are automatically saved.** You can test this out now: change the text “Hello world!” to something else, and refresh the page. Your edit should be restored.

There are several controls available with this playground. Let's go through them:

1. Reset Code
  
  — Remove any edits, and restore the code to its original value.
2. Toggle Line Numbers
  
  — Show or hide line numbers to the left of the code editor.
3. Format Code
  
  — Tweak the code's formatting using Prettier, a code formatter. You can also format the code using your operating system's “Save” shortcut (
  
  ⌘
  
  +
  
  S
  
  )
4. Open in CodeSandbox
  
  — Create a new project on CodeSandbox using the current code.
  
  This is a great way to link someone to the code you've written!
5. Fullscreen
  
  — To really immerse yourself in an exercise, this button allows you to fullscreen the code editor, expanding to fill the screen. You can press
  
  Escape
  
  to exit fullscreen mode.

The playground has some other features, like built-in ESLint warnings, and the ability to toggle “Strict Mode”. We'll learn about those features as they become necessary, later in the course.

**All of your edits are automatically saved.** When you revisit a lesson, your previous edits will be reloaded, and will be indicated by the following indicator in the Playground title bar:

![Close-up screenshot of the playground title bar showing the word “Restored” in yellow text](../../images/00_introduction_03_01_close_up_screenshot_of_the_playground_title_bar_showing_the_word_restored_in_yel.png)

If you’d like to erase your saved edits, you can do so by clicking and holding the **Reset Code** button (). You can also delete the code associated with specific editors on the [Delete Snippets page](https://courses.joshwcomeau.com/joy-of-react/delete-snippets). This may be required if the playground becomes unresponsive (eg. because of an infinite loop).

> Keyboard shortcuts
>
> The playgrounds on this platform use CodeMirror 6. This editor features many common IDE keyboard shortcuts. You can view the full list in the CodeMirror documentation:
>
> - Keyboard shortcuts

### Resizing

The two panes of the course platform can be resized by clicking and dragging on the divider:

To reset the divider to its original position, double-click it.

Alternatively, you can also use keyboard controls. The left/right arrow keys will move the divider, and you can reset it by hitting the Enter key.

> Troubleshooting
>
> Occasionally, the “Result” pane showing a live preview might fail to load. The playground might also become unresponsive if left idle in a tab for a while. **Usually, refreshing the page should fix it.**
>
> Later in this course, you might “break” the playground if you inadvertently introduce an infinite loop. And because edits are saved/restored automatically, the page will just crash when you refresh! For situations like this, you can use the following page to delete saved code edits:
>
> - Delete saved snippets
>
> If you run into any other issues, please post something in Discord, or [reach out to support](https://courses.joshwcomeau.com/support). We'll do our best to get things straightened out!

## Notes

*The Joy of React* is an information-dense course. You'll want to take notes, to make sure you retain what you learn!

If you already have a note-taking system that works, I'd encourage you to keep using it for this course. But, if you *don't* have a note-taking solution, this platform has one! It's not the most sophisticated tool, but it'll allow you to bookmark and/or annotate things you'd like to remember.

When you highlight text in the lessons, you'll notice a tooltip pops up above the selection. You can create a custom note by clicking the pencil icon:

There are many ways to use this feature. You can use it as a bookmarking tool, tagging the parts of the course you want to revisit. Or, you can use it as a note-taking tool, paraphrasing what you learned in the lesson to help it stick.

If you hover or focus a video, a similar tooltip will allow you to annotate a video.

You can view a list of all the notes you've taken on [the Notes tab](https://courses.joshwcomeau.com/joy-of-react/notes). You can also view the notes you've taken for the current lesson using the “” icon in the top-right corner.

**Give it a shot!** Try selecting this text, and create your first note. 😄

> Desktop only
>
> Unfortunately, the notes feature only works on desktop. This is because the UI I chose is overlapped by mobile selection pointers.
>
> This is something I hope to address in the future.

## Reference Modules

For the most part, this course is meant to be done in order. You should start at Module 1, and continue onwards, doing modules and projects as you reach them.

As I was building this course, though, I realized that there's *so much stuff* that React developers are expected to know beyond React itself. Things like:

- Having a solid grasp of JavaScript fundamentals.
- Being up-to-date on bleeding-edge JS syntax and features.
- Understanding complex toolchains involving Node/NPM/Webpack/Babel/etc.
- Knowing how to use a terminal and code editor.

To keep the course streamlined, the main course doesn't discuss these topics. But I've created two extra reference modules that dig into them:

1. JavaScript Primer
  
  , which goes over critical JS fundamentals and modern features.
2. Tools of the Trade
  
  , which looks at all of the tools that modern JavaScript developers are expected to know about.

As you go through the course, you'll notice that there are links to these reference modules as they become relevant. By default, these lessons will open in an overlay.

For example, check out this reference lesson on [JavaScript Arrow Functions 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions). The little “👀” emoji lets you know that this lesson will open in a slide-up modal, letting you “peek” at the content without losing your place.

**These extra modules are intended to be used as an optional reference.** I recommend popping into them as-needed, if there's something you wish you understood a bit better. I don't recommend going through them all at once; you'll have more fun if you stick mainly to the core course content!

## Search

This course platform does have a search feature, though I’ve hidden it remarkably well. 😅

You can search on the [Curriculum page](https://courses.joshwcomeau.com/joy-of-react) by clicking the search icon:

![Screenshot of the curriculum page showing a search icon in the main navigation bar, ahead of “Curriculum”, “Notes”, and other options](../../images/00_introduction_03_02_screenshot_of_the_curriculum_page_showing_a_search_icon_in_the_main_navigation_b.png)
