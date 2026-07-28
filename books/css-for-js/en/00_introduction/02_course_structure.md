# Course Structure

Source: https://courses.joshwcomeau.com/css-for-js/00-introduction/02-structure

This course is broken up into 10 modules.

Each module can be thought of as a mini-course. On average, it should take between 3-6 hours per module, depending on how much knowledge you already have, and how thoroughly you complete the module.

**This course is intended to be done in order, but that's not a hard rule.** Plenty of students have found it worthwhile to "jump around" and explore topics that interest them.

Most modules end in a workshop. A workshop is a real-world-inspired project. We'll apply the skills we've learned in the module to solve a larger problem.

## Code playgrounds

This course platform uses a custom live-editable code playground:

```html
<style>
  .title {
    color: slateblue;
  }
</style>

<h1 class="title">
  Try changing me!
</h1>
```

Result:

> Try changing me!

Not working?

If you're not able to see anything in the "Result" pane, or you're getting an error message, you might need to tweak your browser's privacy settings. Please consult the [Playground Troubleshooting Guide](https://courses.joshwcomeau.com/support/playground-trouble).

Also: If the page is left idle for a while, the connection to the playground may be lost, and the "Result" pane will show a "broken file" icon. Refreshing the page should fix this issue.

Sometimes, the playground will include multiple tabs, with a separate CSS file:

- `index.html`
- `styles.css`

Result:

> Hello World!

You can toggle the "CSS" tab to see additional styles.

This layout exists to make it easier to highlight relevant CSS. Often, I'll want to focus on a couple CSS declarations in particular, but the example has other aesthetic/layout styles. The most-relevant CSS will be on the main pane inside a `<style>` tag, with additional supporting CSS tucked away in a separate tab.

To be clear: I'm not advocating for `<style>` tags! This is just the best way I've found to present examples in this course.

Playground source:

Several students have asked if this Playground component is open-source.

Unfortunately it isn't, but I built this version of the playground on top of [Sandpack](https://sandpack.codesandbox.io/), an incredible open-source project built and maintained by the folks at CodeSandbox. I wrote a blog post about how to use it: ["A World-Class Code Playground with Sandpack"](https://joshwcomeau.com/react/next-level-playground/).

### Playground controls

There are several controls available with this playground. Let's go through them:

- **Reset Code** - Remove any edits, and restore the code to its original value.
- **Toggle Line Numbers** - Show or hide line numbers to the left of the code editor.
- **Format Code** - Tweak the code's formatting using Prettier, a code formatter. You can also format the code using your operating system's "Save" shortcut (`Command` + `S`).
- **Fullscreen** - To really immerse yourself in an exercise, this button allows you to fullscreen the code editor, expanding to fill the screen. You can press `Escape` to exit fullscreen mode.

All of your edits are automatically saved. When you revisit a lesson, your previous edits will be reloaded, and will be indicated by the following indicator in the Playground title bar:

![Close-up screenshot of the playground title bar showing the word "Restored" in yellow text](../../images/00_introduction_02_restored.png)

If you'd like to erase your saved edits, you can do so by clicking and holding the **Reset Code** button.

Keyboard shortcuts:

The playgrounds on this platform use CodeMirror 6. This editor features many common IDE keyboard shortcuts. You can view the full list in the [CodeMirror keyboard shortcut documentation](https://codemirror.net/docs/ref/#commands).

## Asides

The blue box explaining where my Playground came from is called an "Aside". I use this component when I have "extra" information. Maybe it's a bit of a tangent, or maybe it's additional detail about something.

If the content in the aside is long, it'll be expandable. The expandable sections generally won't include "need-to-know" information. Feel free to leave them collapsed if you're already comfortable with the concept being discussed, or it isn't relevant to you.

## Search

This course platform does have a search feature, though I've hidden it remarkably well. You can search on the [Curriculum page](https://courses.joshwcomeau.com/css-for-js) by clicking the search icon:

![Screenshot of the curriculum page showing a search icon in the main navigation bar, ahead of "Curriculum", "Notes", and other options](../../images/00_introduction_02_search_function.png)

Next up: [Notes](https://courses.joshwcomeau.com/css-for-js/00-introduction/02.01-notes)
