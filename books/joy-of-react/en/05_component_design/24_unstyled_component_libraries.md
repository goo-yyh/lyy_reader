# Unstyled Component Libraries

Complex controls such as dialogs, comboboxes, menus, and date pickers require far more than visual styling. They need keyboard interaction, focus management, accessible names, state attributes, pointer behavior, internationalization, and many browser-specific details.

An **unstyled** or **headless** component library provides those mechanics without imposing a product design system. The application supplies its own layout, colors, typography, spacing, and animation.

Start with native HTML when it provides the behavior you need. For richer patterns, a maintained primitive can be safer and cheaper than recreating the complete interaction contract.

## Current maintained options

### Radix Primitives

[Radix Primitives](https://www.radix-ui.com/primitives) provides composable, unstyled React primitives for dialogs, accordions, menus, popovers, selects, tooltips, and many other patterns. Its components follow WAI-ARIA patterns and expose state through props and `data-*` attributes for styling.

Radix is a strong fit for design systems that want explicit compound-component APIs and detailed control over markup and behavior.

### Headless UI

[Headless UI](https://headlessui.com/) is maintained by Tailwind Labs and supports React and Vue. It provides accessible, unstyled components such as Dialog, Menu, Listbox, Combobox, Popover, Tabs, and form controls.

It works without Tailwind, although its examples commonly use Tailwind classes. Current React code should follow the v2 API; older examples using `Dialog.Panel` and `Dialog.Title` target Headless UI v1.

### Ariakit

[Ariakit](https://ariakit.com/) provides accessible components and lower-level stores for dialogs, comboboxes, menus, toolbars, composite widgets, and other patterns. It follows WAI-ARIA interaction models while allowing close control over state and composition.

### Base UI

[Base UI](https://base-ui.com/react/overview/quick-start) is an actively maintained unstyled React library from contributors with experience across Radix, Floating UI, and Material UI. The current package is `@base-ui/react`; the older `@mui/base` package and `mui.com/base-ui` documentation are obsolete.

Base UI includes primitives for dialogs, drawers, menus, fields, popovers, selects, tooltips, and more. Popup components use portals, and the documentation explains the stacking-context setup expected by the library.

### React Aria

[React Aria](https://react-spectrum.adobe.com/react-aria/getting-started.html), maintained by Adobe, now offers both:

- `react-aria-components`, an unstyled component layer with accessibility, interaction, and internationalization behavior built in;
- lower-level `react-aria` Hooks for teams that need to control the DOM structure more precisely.

The project recommends starting with components and dropping down to Hooks only when the additional flexibility is necessary.

## Choosing a library

Evaluate a library against the actual controls and environments in your product:

- Is it actively maintained and compatible with your React version?
- Does it implement the relevant WAI-ARIA pattern and document keyboard behavior?
- Does it handle portals, focus restoration, scroll locking, RTL, touch, and mobile viewport behavior where needed?
- Can you provide accessible labels and visible focus styles through its API?
- Does its composition model work with your styling system and server-rendering setup?
- Can you test it with your supported browsers and assistive technologies?

No library makes an application automatically accessible. The primitive can supply roles and behavior, but the application still owns names, descriptions, content order, contrast, hit targets, error messages, and product-specific testing.

## Mixing libraries

Using primitives from more than one library can be reasonable, especially during incremental migration. Tree-shakable packages generally include only imported components, but mixing libraries is not free:

- lower-level runtimes may not be shared;
- focus, layering, animation, and styling conventions can differ;
- multiple portal roots or z-index systems can interact;
- the team must understand several APIs and upgrade paths.

Prefer one primary system when it meets the product's needs, but do not force a weak component into production merely for consistency. Wrap third-party primitives behind application-owned components so their public API, styling, and migration boundary remain under your control.
