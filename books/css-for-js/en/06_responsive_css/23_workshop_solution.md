# Responsive Store Workshop Solution

This solution makes a desktop storefront work across laptop, tablet, and phone widths. The code is framework-independent: component libraries can emit the same HTML and CSS.

The original design uses a desktop-first progression with three content-tested thresholds:

```css
/* Laptop and smaller: width <= 81.25em */
/* Tablet and smaller: width <= 59.375em */
/* Phone and smaller: width <= 37.5em */
```

These values are starting points for this design, not universal device boundaries.

## 1. Global tokens

Store color channels separately when an alpha variant must reuse them:

```css
:root {
  --white-channels: 0deg 0% 100%;
  --gray-100-channels: 185deg 5% 95%;
  --gray-300-channels: 190deg 5% 80%;
  --gray-700-channels: 220deg 5% 40%;
  --gray-900-channels: 220deg 3% 20%;
  --primary-channels: 340deg 65% 47%;
  --secondary-channels: 240deg 60% 63%;

  --color-white: hsl(var(--white-channels));
  --color-gray-100: hsl(var(--gray-100-channels));
  --color-gray-300: hsl(var(--gray-300-channels));
  --color-gray-700: hsl(var(--gray-700-channels));
  --color-gray-900: hsl(var(--gray-900-channels));
  --color-primary: hsl(var(--primary-channels));
  --color-secondary: hsl(var(--secondary-channels));
  --color-backdrop: hsl(var(--gray-700-channels) / 0.8);
}
```

Custom properties can be used by every component, but they cannot replace thresholds inside media-query conditions.

## 2. Responsive header

Use one semantic header. Hide the promotional row on tablet widths, replace desktop navigation with labeled icon buttons, and keep the corrected top border inside the tablet query:

```html
<header class="site-header">
  <div class="super-header">
    <p>Free shipping on domestic orders over $75!</p>
    <a href="/help">Help</a>
  </div>

  <div class="main-header">
    <a class="logo" href="/" aria-label="Sole and Ankle home">S&amp;A</a>

    <nav class="desktop-nav" aria-label="Primary">
      <a href="/sale">Sale</a>
      <a href="/new">New Releases</a>
      <a href="/men">Men</a>
      <a href="/women">Women</a>
      <a href="/kids">Kids</a>
      <a href="/collections">Collections</a>
    </nav>

    <div class="mobile-actions">
      <button aria-label="Open cart">Bag</button>
      <button aria-label="Search">Search</button>
      <button id="open-menu" aria-label="Open menu">Menu</button>
    </div>
  </div>
</header>
```

```css
.super-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-block-size: 2.5rem;
  padding-inline: 2rem;
  color: var(--color-gray-300);
  background: var(--color-gray-900);
}

.super-header p {
  margin-inline-end: auto;
  color: var(--color-white);
}

.main-header {
  display: flex;
  align-items: baseline;
  gap: 3rem;
  padding: 1.125rem 2rem;
  border-block-end: 1px solid var(--color-gray-300);
}

.logo {
  flex: 1;
}

.desktop-nav {
  display: flex;
  gap: clamp(1rem, 9.2vw - 4.5rem, 3.5rem);
  min-inline-size: 0;
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-gutter: stable;
}

.mobile-actions {
  display: none;
}

@media (width <= 59.375em) {
  .super-header,
  .desktop-nav {
    display: none;
  }

  .main-header {
    align-items: center;
    justify-content: space-between;
    border-block-start: 0.25rem solid var(--color-gray-900);
  }

  .logo {
    flex: none;
  }

  .mobile-actions {
    display: flex;
    gap: 2rem;
  }
}

@media (width <= 37.5em) {
  .main-header {
    padding-inline: 1rem;
  }

  .mobile-actions {
    gap: 1rem;
  }
}
```

The fluid gap delays overflow, while `overflow-x: auto` preserves access when translated or edited labels still need more room.

## 3. Responsive catalog

The sidebar disappears on tablet widths, but breadcrumbs move into the main header so navigation remains available. The optional sort control disappears only on phone widths.

```html
<main class="catalog">
  <aside class="catalog-sidebar">
    <nav aria-label="Breadcrumb">Home / Sale / Shoes</nav>
    <nav aria-label="Shoe categories">Category links…</nav>
  </aside>

  <section class="catalog-main">
    <header class="catalog-heading">
      <div>
        <nav class="mobile-breadcrumbs" aria-label="Breadcrumb">
          Home / Sale / Shoes
        </nav>
        <h1>Running</h1>
      </div>
      <label class="sort-control">
        Sort
        <select>
          <option>Newest releases</option>
          <option>Price</option>
        </select>
      </label>
    </header>

    <div class="shoe-grid">Product cards…</div>
  </section>
</main>
```

```css
.catalog {
  display: grid;
  grid-template-columns: 15.5rem minmax(0, 1fr);
  gap: 2rem;
  align-items: start;
}

.mobile-breadcrumbs {
  display: none;
}

.shoe-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 17.2rem), 1fr));
  gap: 2rem;
}

@media (width <= 59.375em) {
  .catalog {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog-sidebar {
    display: none;
  }

  .mobile-breadcrumbs {
    display: block;
  }

  .catalog-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 1rem;
  }
}

@media (width <= 37.5em) {
  .sort-control {
    display: none;
  }
}
```

If sorting is essential rather than optional, move it into the mobile menu or a filter sheet instead of removing it.

## 4. Accessible mobile menu

A native modal dialog provides focus trapping, background inertness, Escape handling, and focus restoration:

```html
<dialog id="mobile-menu" aria-labelledby="mobile-menu-title">
  <form method="dialog" class="mobile-menu-panel">
    <header>
      <h2 id="mobile-menu-title">Navigation</h2>
      <button value="close" aria-label="Close menu">×</button>
    </header>

    <nav aria-label="Mobile primary">
      <a href="/sale">Sale</a>
      <a href="/new">New Releases</a>
      <a href="/men">Men</a>
      <a href="/women">Women</a>
      <a href="/kids">Kids</a>
      <a href="/collections">Collections</a>
    </nav>
  </form>
</dialog>

<script>
  const menu = document.querySelector('#mobile-menu');
  document.querySelector('#open-menu')
    .addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', (event) => {
    if (event.target === menu) menu.close();
  });
</script>
```

```css
#mobile-menu {
  position: fixed;
  inset: 0 0 0 auto;
  inline-size: min(20rem, 100%);
  block-size: 100dvh;
  max-inline-size: none;
  max-block-size: none;
  margin: 0;
  padding: 0;
  border: 0;
}

#mobile-menu::backdrop {
  background: var(--color-backdrop);
}

.mobile-menu-panel {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-block-size: 100%;
  padding: 1.5rem 2rem;
}

.mobile-menu-panel nav {
  display: grid;
  gap: 1rem;
}

.mobile-menu-panel a {
  color: var(--color-gray-900);
  font-size: 1.125rem;
  font-weight: 600;
  text-decoration: none;
  text-transform: uppercase;
}
```

A maintained dialog primitive is also valid. Whether state is controlled by application code or internally by the primitive is an architectural choice; the rendered interaction must still satisfy the same accessibility behavior.

## Verification checklist

- Resize slowly around every threshold and at fractional widths.
- Test the header with long translated labels and 200% zoom.
- Confirm every mobile icon has an accessible name and visible focus.
- Verify breadcrumbs remain available after the sidebar disappears.
- Open and close the menu with pointer, keyboard, Escape, and a screen reader.
- Test the mobile menu with dynamic browser controls and the on-screen keyboard.
- Check the product grid with long names, missing images, and narrow containers.
