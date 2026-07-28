# Workshop Solution: The Grid Times

This workshop combines the module's ideas in a responsive newspaper page. The solution is plain HTML and CSS so that every layout decision is visible.

![A three-column newspaper layout](../../images/08_css_grid_01_01_a_screenshot_of_a_3_column_newspaper_website.png)

## Requirements

The page should:

- preserve a logical DOM and keyboard order at every width;
- use a centered masthead with unequal side controls;
- switch from one column to a multi-column front page;
- keep every flexible track shrinkable;
- use clear dividers without doubled borders;
- truncate optional teaser copy without removing it from the document;
- build a fluid specialty-story collection;
- remain usable with long text, narrow screens, and enlarged type.

## Complete markup

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>The Grid Times</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header class="site-header">
      <button class="edition" type="button">Today’s edition</button>
      <a class="masthead" href="/">The Grid Times</a>
      <button class="menu" type="button">Menu</button>
    </header>

    <nav class="sections" aria-label="Sections">
      <a href="#world">World</a>
      <a href="#science">Science</a>
      <a href="#culture">Culture</a>
      <a href="#sports">Sports</a>
    </nav>

    <main>
      <section class="top-stories" aria-labelledby="top-heading">
        <h1 id="top-heading" class="visually-hidden">Top stories</h1>

        <article class="lead-story" id="world">
          <div
            class="story-art art-world"
            role="img"
            aria-label="Layered blue and gold map shapes"
          ></div>
          <div class="story-copy">
            <p class="kicker">World</p>
            <h2>Coastal cities agree on a shared climate plan</h2>
            <p class="summary">
              The agreement links flood preparation, public transport, and
              neighborhood cooling projects across five regions.
            </p>
            <p class="byline">By Mina Rao · 8 min read</p>
          </div>
        </article>

        <section class="latest" aria-labelledby="latest-heading">
          <h2 id="latest-heading">Latest</h2>
          <article>
            <p class="kicker">Science</p>
            <h3>A tiny sensor maps air quality block by block</h3>
            <p class="byline">4 min read</p>
          </article>
          <article>
            <p class="kicker">Culture</p>
            <h3>Night libraries create a new home for local music</h3>
            <p class="byline">6 min read</p>
          </article>
        </section>

        <aside class="opinions" aria-labelledby="opinion-heading">
          <h2 id="opinion-heading">Opinion</h2>
          <article>
            <span class="avatar" aria-hidden="true">AR</span>
            <div>
              <h3>Design public space for the hottest day</h3>
              <p class="byline">Ari Reed</p>
            </div>
          </article>
          <article>
            <span class="avatar avatar-coral" aria-hidden="true">JL</span>
            <div>
              <h3>Small museums can lead digital preservation</h3>
              <p class="byline">Jules Lin</p>
            </div>
          </article>
          <article>
            <span class="avatar avatar-gold" aria-hidden="true">NS</span>
            <div>
              <h3>The case for slower neighborhood streets</h3>
              <p class="byline">Noor Shah</p>
            </div>
          </article>
        </aside>
      </section>

      <section class="specialties" aria-labelledby="specialty-heading">
        <header>
          <p class="kicker">More coverage</p>
          <h2 id="specialty-heading">Specialty desks</h2>
        </header>

        <div class="specialty-grid">
          <article id="science">
            <div
              class="story-art art-science"
              role="img"
              aria-label="Circular forms resembling microscope cells"
            ></div>
            <p class="kicker">Science</p>
            <h3>Open laboratories share tools with rural schools</h3>
            <p class="teaser">
              Mobile labs bring field microscopes, environmental sensors, and
              mentors to classrooms far from research centers.
            </p>
            <a href="/science/open-labs">Read story</a>
          </article>

          <article id="culture">
            <div
              class="story-art art-culture"
              role="img"
              aria-label="Overlapping coral and violet theater curtains"
            ></div>
            <p class="kicker">Culture</p>
            <h3>A theater archive comes alive through community stories</h3>
            <p class="teaser">
              Volunteers are pairing decades of playbills with oral histories
              from performers, ushers, and audiences.
            </p>
            <a href="/culture/theater-archive">Read story</a>
          </article>

          <article id="sports">
            <div
              class="story-art art-sports"
              role="img"
              aria-label="Green track lanes crossing a dark field"
            ></div>
            <p class="kicker">Sports</p>
            <h3>The relay club where every pace has a place</h3>
            <p class="teaser">
              A neighborhood team redesigned practice around cooperation,
              recovery, and long-term participation.
            </p>
            <a href="/sports/community-relay">Read story</a>
          </article>
        </div>
      </section>

      <section class="newsletter" aria-labelledby="newsletter-heading">
        <div>
          <p class="kicker">Daily briefing</p>
          <h2 id="newsletter-heading">The essential stories, once a day</h2>
        </div>
        <form>
          <label for="email">Email address</label>
          <div class="form-row">
            <input id="email" name="email" type="email" autocomplete="email" />
            <button type="submit">Subscribe</button>
          </div>
        </form>
      </section>
    </main>

    <footer>Independent reporting for curious readers.</footer>
  </body>
</html>
```

## Complete styles

```css
:root {
  color-scheme: light;
  font-family: Georgia, "Times New Roman", serif;
  color: #171717;
  background: #f8f5ed;
  --paper: #fffdf7;
  --ink-soft: #5b5b57;
  --rule: #9f9a8f;
  --accent: #9f2d24;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--paper);
}

button,
input {
  font: inherit;
}

a {
  color: inherit;
}

.site-header,
.sections,
main,
body > footer {
  width: min(calc(100% - 2rem), 74rem);
  margin-inline: auto;
}

.site-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 1rem;
  padding-block: 1.25rem;
  border-block-end: 3px double #222;
}

.masthead {
  grid-column: 2;
  font-size: clamp(1.6rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1;
  text-decoration: none;
}

.edition {
  justify-self: start;
}

.menu {
  justify-self: end;
}

.edition,
.menu {
  min-width: 0;
  padding: 0.45rem 0.7rem;
  border: 1px solid #222;
  background: transparent;
}

.sections {
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  padding-block: 0.75rem;
  border-block-end: 1px solid var(--rule);
  font-family: system-ui, sans-serif;
  white-space: nowrap;
}

.sections a {
  text-decoration: none;
}

main {
  padding-block: 1.5rem 3rem;
}

.top-stories {
  display: grid;
  grid-template-columns:
    minmax(0, 2fr)
    minmax(13rem, 1fr)
    minmax(14rem, 1fr);
  grid-template-areas: "lead latest opinions";
  gap: 1.5rem;
  align-items: start;
}

.lead-story {
  grid-area: lead;
  display: grid;
  grid-template-rows: minmax(16rem, 52vh) auto;
  min-width: 0;
}

.latest {
  grid-area: latest;
}

.opinions {
  grid-area: opinions;
}

.story-art {
  min-width: 0;
  background: #ddd;
}

.art-world {
  background:
    linear-gradient(25deg, transparent 42%, #e9b949 43% 56%, transparent 57%),
    linear-gradient(145deg, #173f5f 0 42%, #4f91a8 43% 72%, #d9c6a3 73%);
}

.story-copy {
  padding-block-start: 1rem;
}

.kicker,
.byline {
  margin: 0;
  font-family: system-ui, sans-serif;
}

.kicker {
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.byline {
  color: var(--ink-soft);
  font-size: 0.82rem;
}

h1,
h2,
h3,
p {
  overflow-wrap: anywhere;
}

.lead-story h2 {
  margin-block: 0.35rem 0.6rem;
  font-size: clamp(2rem, 4vw, 4rem);
  line-height: 0.98;
}

.summary {
  margin-block: 0 0.75rem;
  color: #343431;
  font-size: 1.05rem;
  line-height: 1.5;
}

.latest h2,
.opinions > h2 {
  margin-block: 0;
  padding-block-end: 0.6rem;
  border-block-end: 2px solid #222;
  font-size: 1.2rem;
}

.latest article {
  padding-block: 1rem;
  border-block-end: 1px solid var(--rule);
}

.latest h3,
.opinions h3,
.specialty-grid h3 {
  margin-block: 0.35rem 0.65rem;
  line-height: 1.15;
}

.opinions > article {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.75rem;
  align-items: start;
  padding-block: 1rem;
  border-block-end: 1px solid var(--rule);
}

.avatar {
  display: grid;
  place-items: center;
  width: 2.75rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #39786f;
  color: white;
  font: 700 0.8rem/1 system-ui, sans-serif;
}

.avatar-coral {
  background: #ad4f49;
}

.avatar-gold {
  background: #8b6a19;
}

.specialties {
  margin-block-start: 2.5rem;
  padding-block-start: 1.5rem;
  border-block-start: 3px double #222;
}

.specialties > header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 1rem;
}

.specialties > header h2 {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.4rem);
}

.specialty-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1px;
  margin-block-start: 1rem;
  padding: 1px;
  background: var(--rule);
}

.specialty-grid article {
  display: grid;
  grid-template-rows: 10rem auto auto 1fr auto;
  min-width: 0;
  gap: 0.55rem;
  padding: 1rem;
  background: var(--paper);
}

.art-science {
  background: radial-gradient(circle at 30% 40%, #f1f3f5 0 10%, transparent 11%),
    radial-gradient(circle at 65% 55%, #91a7ff 0 18%, transparent 19%), #364fc7;
}

.art-culture {
  background: linear-gradient(115deg, #a61e4d 0 38%, #e64980 39% 62%, #6741d9 63%);
}

.art-sports {
  background: repeating-linear-gradient(100deg, #1b4332 0 2.5rem, #74b816 2.5rem 2.7rem);
}

.specialty-grid .teaser {
  display: -webkit-box;
  align-self: start;
  margin: 0;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-height: 1.45;
}

.specialty-grid a {
  justify-self: start;
  font-family: system-ui, sans-serif;
  font-weight: 700;
}

.newsletter {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 1fr);
  gap: 2rem;
  align-items: end;
  margin-block-start: 2.5rem;
  padding: 1.5rem;
  background: #eee8dc;
}

.newsletter h2 {
  margin-block: 0.25rem 0;
}

.newsletter label {
  display: block;
  margin-block-end: 0.35rem;
  font: 700 0.8rem/1.2 system-ui, sans-serif;
}

.form-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
}

.form-row input,
.form-row button {
  min-width: 0;
  min-height: 2.75rem;
  border: 1px solid #222;
}

.form-row button {
  padding-inline: 1rem;
  background: #222;
  color: white;
}

body > footer {
  padding-block: 1.5rem;
  border-block-start: 1px solid var(--rule);
  color: var(--ink-soft);
  font-family: system-ui, sans-serif;
  text-align: center;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (width < 62rem) {
  .top-stories {
    grid-template-columns: minmax(0, 2fr) minmax(14rem, 1fr);
    grid-template-areas:
      "lead lead"
      "latest opinions";
  }
}

@media (width < 44rem) {
  .edition {
    display: none;
  }

  .site-header {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .masthead {
    grid-column: 1;
    justify-self: start;
  }

  .top-stories {
    grid-template-columns: 1fr;
    grid-template-areas:
      "lead"
      "latest"
      "opinions";
  }

  .lead-story {
    grid-template-rows: 14rem auto;
  }

  .newsletter {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

@media (width < 26rem) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
```

## Why the solution holds together

- `minmax(0, 1fr)` and `min-width: 0` prevent long text from forcing flexible columns wider.
- Grid areas make breakpoint changes readable while the DOM order remains lead, latest, opinion.
- The masthead uses equal flexible side tracks until the narrow breakpoint deliberately changes the structure.
- The specialty collection uses guarded auto-fit minimums, so a card never requires more than its container width.
- The one-pixel background-and-gap technique produces clean specialty dividers.
- Every real wide-content decision has a local owner; the page does not hide overflow globally.

## Verification checklist

Test the finished page at widths around `320px`, `704px`, `992px`, and above:

1. No horizontal page scrollbar appears.
2. The masthead is centered at wide sizes and switches cleanly on narrow screens.
3. The top stories use one, two, and three columns at the intended ranges.
4. Keyboard focus follows the visible section sequence.
5. Specialty cards add or remove columns without dropping below their minimum.
6. Enlarged text wraps without covering controls.
7. Every form control has an accessible label and visible focus treatment.

This solution is complete when these behaviors survive content changes—not merely when one screenshot matches.
