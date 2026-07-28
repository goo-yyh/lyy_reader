# Font Stacks

`font-family` is an ordered list of candidates:

```css
.product-name {
  font-family: "Brand Sans", Inter, system-ui, sans-serif;
}
```

For each text run, the browser tries to match the requested family, weight, style, stretch, language, and character coverage. If the first family is unavailable or lacks a glyph, matching continues through the list. One element can therefore contain glyphs from several fonts.

Always end with an appropriate generic family such as `serif`, `sans-serif`, or `monospace`. The generic lets the user agent choose a usable default even when every named family fails.

Quote family names containing spaces. Do not quote generic keywords:

```css
.correct {
  font-family: "Noto Sans", "Segoe UI", sans-serif;
}
```

## A system UI stack

For application interfaces, the platform UI font is a strong default:

```css
:root {
  --font-ui:
    system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
}

body {
  font-family: var(--font-ui);
}
```

`system-ui` asks for the operating system's interface font. The older aliases and named fonts provide additional coverage. The result is intentionally platform-native rather than pixel-identical:

| Windows | macOS |
| --- | --- |
| ![System stacks on Windows](../../images/07_typography_and_media_07_01_pokemon_windows.png) | ![System stacks on macOS](../../images/07_typography_and_media_07_02_pokemon_macos.png) |

For code:

```css
:root {
  --font-code:
    ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", Menlo,
    monospace;
}

code,
pre {
  font-family: var(--font-code);
}
```

## Language coverage

A stack should be tested with the actual scripts used by the product. A Latin brand face may not contain Chinese glyphs; the browser will silently mix in a fallback:

```css
:lang(zh-CN) {
  font-family:
    "Brand Sans", "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei",
    system-ui, sans-serif;
}
```

Choose fallbacks with compatible mood and metrics, but prioritize complete, readable glyph coverage. Test punctuation, numbers, currency symbols, accented characters, emoji, and bold/italic text—not only an English alphabet sample.

The generic family also matters semantically:

- `serif` works well for many long-form reading designs;
- `sans-serif` is common for interfaces;
- `monospace` promises equal character advances and is useful for code;
- `system-ui` follows platform interface conventions;
- `ui-serif`, `ui-sans-serif`, and `ui-monospace` request platform UI variants where available.

These are categories, not guaranteed typefaces. Their concrete result can vary by browser, operating system, language, and user settings.

## Fallbacks are part of the design

Fallback text can appear when:

- the web font has not loaded yet;
- the font request fails or is blocked;
- a face does not include the requested weight or character;
- the user overrides page fonts;
- a privacy, data-saving, or content-security policy prevents loading.

Do not hide text while waiting for a preferred face. Instead, choose a fallback with similar width and vertical metrics so wrapping and layout remain stable. Font metric overrides can refine this match later, but the stack must first be sensible without them.

## Reusable tokens

Store intentional stacks once, then assign them by role:

```css
:root {
  --font-body: Georgia, "Times New Roman", serif;
  --font-ui:
    system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-code:
    ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace;
}

body {
  font-family: var(--font-body);
}

button,
input,
select,
textarea {
  font: inherit;
}

.toolbar {
  font-family: var(--font-ui);
}
```

Form controls do not consistently inherit the surrounding font through every browser default, so an explicit `font: inherit` keeps them aligned with the component.

The full matching algorithm is specified in [CSS Fonts](https://www.w3.org/TR/css-fonts-4/). In practice, inspect the rendered font in developer tools and test on at least one device from every platform the product supports.
