# Character Creator Workshop Solution

This solution assembles the module's core ideas into a character-customization screen:

- a constrained content column for controls;
- a viewport-fixed SVG character;
- horizontally scrollable option rows;
- a fixed perspective band behind the character;
- a footer that paints over both fixed layers;
- keyboard-efficient option groups.

The examples use React and CSS Modules, but every layout rule is ordinary CSS.

## 1. Footer link color

The footer has light text on a dark background. Make links inherit that foreground color:

```css
.footer {
  position: relative;
  padding: 64px;
  background: hsl(0deg 0% 5%);
  color: white;
  text-align: center;
}

.footer a {
  color: inherit;
}
```

`position: relative` also makes the footer a positioned box. Because it appears after the editor in the DOM and no explicit stack levels interfere, it paints after the comparable fixed decorations.

Do not remove the normal focus indicator. If the inherited link color needs more distinction, add an underline:

```css
.footer a {
  color: inherit;
  text-decoration-thickness: 0.12em;
  text-underline-offset: 0.2em;
}
```

## 2. Main layout and fixed character

Constrain the text and controls while leaving the right side available for the character:

```css
.characterEditor {
  padding-block: 128px 64px;
}

.maxWidthWrapper {
  position: relative;
}

.header {
  width: 65%;
  padding-block-end: 64px;
}

.controlColumn {
  width: 50%;
}
```

Place the character relative to the viewport:

```css
.characterWrapper {
  position: fixed;
  top: 15%;
  right: 5%;
  bottom: 5%;
  left: 60%;
  min-height: 500px;
  pointer-events: none;
}

.character {
  display: block;
  width: 100%;
  height: 100%;
}
```

`top` and `bottom` give the fixed wrapper a definite used height. The SVG can therefore resolve `height: 100%`. `left` and `right` similarly give it a definite available width.

`min-height: 500px` preserves the illustration's minimum scale in short windows. The lower part may be clipped by the viewport; because the illustration is decorative and controls remain reachable, this is acceptable for the desktop design.

### Why `min-height` alone collapses the SVG

This incomplete rule is not enough:

```css
.characterWrapper {
  position: fixed;
  top: 15%;
  left: 60%;
  min-height: 500px;
}

.character {
  height: 100%;
}
```

`min-height` constrains the wrapper but does not give percentage-height descendants a definite specified height. The parent asks its contents how tall it should be while the child asks for a percentage of the parent's height. Adding `bottom`, setting an explicit `height`, or sizing the SVG directly breaks that dependency.

## 3. Horizontally scrollable option rows

Each control card may contain more options than fit in its width. Use Flexbox to keep options in one row and make that row the scroll container:

```css
.buttonRow {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  margin: 0 -22px -22px;
  padding: 22px;
  overscroll-behavior-inline: contain;
}

.toggleButton {
  flex: 0 0 50px;
  width: 50px;
  height: 50px;
  border: 2px solid hsl(0deg 0% 5%);
  border-radius: 2px;
  background: white;
  font-size: 1.25rem;
  font-weight: 700;
  cursor: pointer;
}

.toggleButton:focus-visible {
  outline: 3px solid royalblue;
  outline-offset: 2px;
}

.toggleButton[aria-pressed='true'] {
  border-width: 6px;
}
```

The negative outer margin lets the scrolling surface reach the control card's padded edges; equal padding keeps the first and last options visible. `flex: 0 0 50px` prevents shrinking and creates intentional inline overflow.

Do not use `overflow: hidden`: keyboard focus must be able to reveal every option.

## 4. Perspective band and painting order

Render the band before the character in the DOM:

```jsx
<main className={styles.characterEditor}>
  <div
    className={styles.perspectiveEffect}
    aria-hidden="true"
  />

  <MaxWidthWrapper>
    {/* header and controls */}
  </MaxWidthWrapper>

  <div
    className={styles.characterWrapper}
    aria-hidden="true"
  >
    <Character />
  </div>
</main>
```

Fix the band to the lower 40% of the viewport:

```css
.perspectiveEffect {
  position: fixed;
  inset: 60% 0 0;
  background: hsl(195deg 20% 86%);
  pointer-events: none;
}
```

The desired order follows DOM order among comparable positioned boxes:

```text
perspective band
character
footer
```

The band appears first, the character later, and the positioned footer after the editor. This satisfies the design without `z-index`.

This solution depends on those elements remaining in comparable parent stacking contexts. If a transform, opacity, isolation, or explicit stack level changes the context tree, define the intended page-layer architecture explicitly rather than adding arbitrary numbers.

## 5. Use radio groups for many mutually exclusive options

`aria-pressed` buttons are valid toggle buttons, but dozens of them create dozens of Tab stops. A radio group better represents “choose exactly one body, face, or color”: Tab enters the group and arrow keys move between options.

```jsx
function OptionGroup({
  name,
  legend,
  options,
  value,
  onChange,
}) {
  return (
    <fieldset className={styles.optionGroup}>
      <legend>{legend}</legend>

      <div className={styles.buttonRow}>
        {options.map(({ id, label, color, children }) => {
          const inputId = `${name}-${id}`;

          return (
            <div className={styles.option} key={id}>
              <input
                className={styles.radio}
                type="radio"
                id={inputId}
                name={name}
                value={id}
                checked={value === id}
                onChange={() => onChange(id)}
              />
              <label
                className={styles.optionLabel}
                htmlFor={inputId}
                style={{ backgroundColor: color }}
              >
                <span className="visually-hidden">
                  {label}
                </span>
                {children}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
```

```css
.optionGroup {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.option {
  position: relative;
  flex: 0 0 50px;
  width: 50px;
  height: 50px;
}

.radio {
  position: absolute;
  z-index: 1;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.optionLabel {
  display: grid;
  width: 100%;
  height: 100%;
  place-items: center;
  border: 2px solid hsl(0deg 0% 5%);
  border-radius: 2px;
  font-weight: 700;
}

.radio:focus-visible + .optionLabel {
  outline: 3px solid royalblue;
  outline-offset: 2px;
}

.radio:checked + .optionLabel {
  border-width: 6px;
}
```

The transparent radio is still interactive and exposed to assistive technology. Its visible label carries the custom appearance. Do not add `aria-hidden` to the input, and do not replace native `checked` state with color alone.

## 6. Responsive safety

The 65%/50% split assumes a desktop viewport. At narrower widths, return the content to one column and give the character an explicit responsive rectangle:

```css
@media (max-width: 48rem) {
  .characterEditor {
    padding-block-start: 64px;
  }

  .header,
  .controlColumn {
    width: 100%;
  }

  .header {
    padding-block-end: min(52vh, 32rem);
  }

  .characterWrapper {
    top: 8rem;
    right: auto;
    bottom: auto;
    left: 50%;
    width: min(60vw, 18rem);
    height: min(45dvh, 26rem);
    min-height: 0;
    transform: translateX(-50%);
  }

  .perspectiveEffect {
    inset-block-start: 50%;
  }
}
```

Test the final screen with keyboard navigation, 200% text zoom, a short viewport, persistent scrollbars, and long localized labels.

## Final reasoning check

- The content column remains in flow and determines document height.
- The character and perspective band are fixed and do not reserve space.
- Definite opposing insets let the SVG percentage height resolve.
- Option rows are true horizontal scroll containers.
- DOM order supplies the simple visual layering.
- The footer remains reachable and paints over fixed decoration.
- Native radio groups reduce keyboard effort and expose selection state.
