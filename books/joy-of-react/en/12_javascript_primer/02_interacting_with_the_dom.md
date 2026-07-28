# Interacting With the DOM

The Document Object Model represents an HTML document as a tree of nodes. Browser APIs let JavaScript select, create, update, move, and remove those nodes.

React usually performs these operations from a declarative description. Direct DOM work is still useful for understanding what React coordinates and for integrating focus, measurement, media, and third-party widgets.

## Selecting elements

`querySelector` returns the first matching element, or `null` when nothing matches:

```js
const dialog = document.querySelector('[data-dialog]');

if (dialog === null) {
  throw new Error('Expected the dialog to exist');
}
```

The argument is a CSS selector. A search can begin at `document` or at a specific element:

```js
const header = document.querySelector('header');
const firstHeaderLink = header?.querySelector('a');
```

Optional chaining makes the second result `undefined` when `header` is `null`. It does not prove that the element exists; code that requires the node should check and fail explicitly.

`querySelectorAll` returns a static `NodeList` containing every current match:

```js
const enabledButtons = document.querySelectorAll(
  'button:not(:disabled)'
);

enabledButtons.forEach((button) => {
  button.classList.add('ready');
});
```

The list does not automatically gain elements added after the query. Run the query again when a fresh snapshot is required.

## Updating elements safely

Prefer the API that describes the intended change:

```js
const status = document.querySelector('[data-status]');

if (status !== null) {
  status.textContent = 'Online';
  status.classList.remove('offline');
  status.classList.add('online');
  status.setAttribute('aria-live', 'polite');
  status.dataset.state = 'connected';
}
```

- `textContent` reads or writes text without parsing HTML.
- `classList` adds, removes, toggles, or replaces individual classes.
- `setAttribute` handles attributes such as `aria-live`.
- `dataset.state` corresponds to the `data-state` attribute.

Avoid inserting untrusted strings with `innerHTML`. It parses markup and can create a cross-site-scripting vulnerability. Use `textContent` for text and `createElement` for structure.

## Creating, attaching, and removing elements

`createElement` creates a detached element. It becomes visible only after it is attached to the document:

```js
const list = document.querySelector('[data-items]');

if (list === null) {
  throw new Error('Expected an item list');
}

const item = document.createElement('li');
item.textContent = 'Learn DOM fundamentals';
item.classList.add('item');

list.append(item);
```

`append` accepts nodes and strings. Related methods include `prepend`, `before`, `after`, and `replaceWith`.

An attached node can be moved by appending it somewhere else; a DOM node can have only one parent. Remove it with `remove()`:

```js
item.remove();
```

For many insertions, build the nodes in a `DocumentFragment` and append the fragment once:

```js
const fragment = document.createDocumentFragment();

for (const label of ['Alpha', 'Beta', 'Gamma']) {
  const item = document.createElement('li');
  item.textContent = label;
  fragment.append(item);
}

list.append(fragment);
```

## DOM ownership in React

Do not routinely mutate nodes that React owns. React may overwrite the change during its next render because the JSX tree remains the source of truth.

Use state and JSX for application UI. Use a ref and an effect for a narrow imperative operation:

```jsx
import { useEffect, useRef } from 'react';

function SearchField() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} aria-label="Search" />;
}
```

The effect runs in the browser after React commits the element. Event subscriptions and third-party widgets also belong in effects with corresponding cleanup.

## Practice

Given this HTML, make the button add numbered list items. A second button should remove the most recently added item. Do not use `innerHTML`.

```html
<button type="button" data-add>Add item</button>
<button type="button" data-remove>Remove last</button>
<ul data-items></ul>
```

## Solution

```js
const addButton = document.querySelector('[data-add]');
const removeButton = document.querySelector('[data-remove]');
const list = document.querySelector('[data-items]');

if (addButton === null || removeButton === null || list === null) {
  throw new Error('The item controls are incomplete');
}

let nextNumber = 1;

addButton.addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = `Item ${nextNumber}`;
  nextNumber += 1;
  list.append(item);
});

removeButton.addEventListener('click', () => {
  list.lastElementChild?.remove();
});
```

The list owns its children, so `lastElementChild` identifies the node to remove. Optional chaining makes removal a no-op when the list is empty.
