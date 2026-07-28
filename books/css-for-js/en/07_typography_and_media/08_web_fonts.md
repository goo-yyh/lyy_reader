# Web Fonts

A web font is a downloadable font face selected by CSS. It can strengthen visual identity, but it also adds network work and creates a period in which the preferred face may be unavailable.

Before shipping a font:

- confirm that its license permits web embedding and any planned subsetting;
- obtain a web-oriented WOFF2 file from the foundry or a trusted build process;
- decide which languages, weights, and styles the product truly needs;
- design a readable fallback stack.

Do not assume that owning a desktop font license permits serving the file from a website.

## Defining faces with `@font-face`

Each static weight and style is a separate face:

```css
@font-face {
  font-family: "Atlas";
  src: url("/fonts/atlas-regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Atlas";
  src: url("/fonts/atlas-bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Atlas";
  src: url("/fonts/atlas-italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}

:root {
  font-family: "Atlas", system-ui, sans-serif;
}
```

The family name groups the faces. `font-weight` and `font-style` describe which request each file can satisfy; they do not transform the file.

```css
strong {
  font-weight: 700;
}

em {
  font-style: italic;
}
```

The browser downloads a face when applicable text needs it, not merely because an `@font-face` rule exists. A bold file is normally not fetched on a page that never requests that face.

URLs inside `@font-face` are resolved relative to the stylesheet that contains the rule. If a bundler fingerprints assets, import or place the files according to that build system rather than assuming `/fonts/` is copied automatically.

The descriptors and matching behavior are defined in [CSS Fonts](https://www.w3.org/TR/css-fonts-4/).

## WOFF2 and delivery

WOFF2 is the normal delivery format for modern browsers because it compresses font data for the web. Keep the original licensed masters outside the public bundle; generate WOFF2 during an audited asset step or use files supplied by the font vendor.

The server should:

- return a successful response with an appropriate font MIME type;
- allow cross-origin access when the font lives on another origin;
- use long-lived immutable caching for content-hashed filenames;
- avoid compression work that adds no benefit to an already compressed WOFF2 file.

Open the Network panel and verify the final URL, status, transfer size, cache policy, and initiator. A CSS rule can be syntactically correct while the actual request fails because of routing, CORS, or case-sensitive filenames.

## Real faces versus synthesis

If bold or italic is requested but the family lacks that face, the browser may synthesize it by thickening or slanting another face. Synthetic forms can distort spacing and letter shapes:

![A true bold face](../../images/07_typography_and_media_08_01_screenshot_of_the_words_this_sentence_has_some_bold_words_with_true_bold_lettering.png)

![A synthesized bold face](../../images/07_typography_and_media_08_02_screenshot_of_the_words_this_sentence_has_some_bold_words_with_emulated_bold_lettering.png)

The same distinction applies to real and synthesized italics:

| True italic | Synthesized slant |
| --- | --- |
| ![A true italic face](../../images/07_typography_and_media_08_03_screenshot_of_the_words_this_sentence_has_some_italic_words_with_true_italic_lettering.png) | ![A synthesized italic face](../../images/07_typography_and_media_08_04_screenshot_of_the_words_this_sentence_has_some_italic_words_with_faux_italic_lettering.png) |

When typographic fidelity matters and all required faces are provided, synthesis can be disabled:

```css
html {
  font-synthesis: none;
}
```

Do this only after testing missing-file and missing-glyph scenarios. Preventing synthesis does not create a missing face; the browser will choose the closest available real face or another family.

## Third-party hosting versus self-hosting

A font service can generate CSS and select subsets automatically. Self-hosting offers direct control over privacy, caching, versioning, response headers, and the number of network origins. Neither option is automatically faster:

- an extra origin can add connection setup;
- an unoptimized self-hosted file can be much larger;
- a service stylesheet adds another discovery step;
- an application build can inline or preload assets incorrectly.

Measure the complete request chain on an empty cache. If using a third party, review its data handling and availability. If self-hosting, keep the license notice and the exact font version with the project.

Avoid `local()` unless using an installed font is intentional:

```css
/* The installed copy may be a different version from the tested web file. */
@font-face {
  font-family: "Atlas";
  src:
    local("Atlas"),
    url("/fonts/atlas-regular.woff2") format("woff2");
}
```

`local()` can save a request, but it makes glyphs and metrics depend on an unknown installed version.

## Practice: a two-face family

Given `/fonts/newsreader-regular.woff2` and `/fonts/newsreader-bold.woff2`, define a family that uses a serif fallback, shows fallback text immediately, and never synthesizes bold.

```html
<article class="feature">
  <h1>A durable font setup</h1>
  <p>
    The regular face renders this paragraph. <strong>The bold face renders this
    phrase.</strong>
  </p>
</article>
```

```css
@font-face {
  font-family: "Newsreader Local";
  src: url("/fonts/newsreader-regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Newsreader Local";
  src: url("/fonts/newsreader-bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

.feature {
  max-inline-size: 65ch;
  font-family: "Newsreader Local", Georgia, serif;
  font-synthesis: none;
}
```
