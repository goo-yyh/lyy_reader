# Media-Query Exercises

## Exercise 1: A disappearing sidebar

Start with a two-column page containing navigation and main content. Below `43.75em`, remove the sidebar and let the article fill the available width. Above that point, restore the sidebar and adjust the outer spacing.

If the sidebar contains the page's only primary navigation, do not make those destinations unavailable. Add an equivalent menu control for the narrow layout.

### Solution

```css
.wrapper {
  padding: 2rem;
}

.sidebar {
  display: none;
}

main {
  min-width: 0;
  border-radius: 1rem;
}

@media (width >= 43.75em) {
  .wrapper {
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr);
    padding-inline-end: 0;
  }

  .sidebar {
    display: block;
  }

  main {
    border-radius: 1rem 0 0 1rem;
  }
}
```

The base layout is usable before the query matches. `minmax(0, 1fr)` and `min-width: 0` allow long content to shrink instead of creating horizontal page overflow.

## Exercise 2: A responsive modal

Build a modal that is centered and capped on wide screens, but becomes a full-screen sheet below `40em`.

![A mobile modal occupying the available screen](../../images/06_responsive_css_05_01_a_well_designed_mobile_modal.png)

Use a native `<dialog>` or a maintained dialog primitive instead of recreating modal behavior with an ordinary `<div>`. A modal needs a label, keyboard focus management, Escape handling, focus restoration, and an inert background—not just fixed positioning.

### Solution

```html
<button id="open-settings">Open settings</button>

<dialog class="settings-dialog" aria-labelledby="settings-title">
  <form method="dialog" class="settings-dialog__panel">
    <header>
      <h2 id="settings-title">Settings</h2>
      <button value="cancel" aria-label="Close settings">×</button>
    </header>

    <label>
      Display name
      <input name="display-name" autocomplete="name">
    </label>

    <footer>
      <button value="cancel">Cancel</button>
      <button value="save">Save</button>
    </footer>
  </form>
</dialog>

<script>
  const dialog = document.querySelector('.settings-dialog');
  const openButton = document.querySelector('#open-settings');

  openButton.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close('cancel');
  });
</script>
```

```css
.settings-dialog {
  width: min(32rem, calc(100% - 2rem));
  max-height: min(42rem, calc(100% - 2rem));
  padding: 0;
  border: 0;
  border-radius: 1rem;
  overflow: auto;
}

.settings-dialog::backdrop {
  background: rgb(0 0 0 / 0.55);
}

.settings-dialog__panel {
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
}

.settings-dialog header,
.settings-dialog footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

@media (width < 40em) {
  .settings-dialog {
    width: 100%;
    max-width: none;
    height: 100%;
    max-height: none;
    margin: 0;
    border-radius: 0;
  }

  .settings-dialog__panel {
    min-height: 100%;
    grid-template-rows: auto 1fr auto;
  }
}
```

Test opening, closing, repeated opening, Escape, Tab and Shift+Tab, screen-reader naming, zoomed text, and the on-screen keyboard. A maintained library can provide extra policy and animation, but it does not remove the need to test the final composition.
