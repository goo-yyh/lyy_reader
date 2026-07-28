# Narrow Component Capabilities

The principle of least privilege says that a participant should receive only the capabilities required for its job. In component design, a more precise term is often **least authority**: pass the narrowest callback or value that lets a child fulfill its responsibility.

![A shopping list containing apples, bananas, and carrots](../../images/07_happy_practices_12_01_screenshot_of_the_shopping_list_app_showing_3_items_on_the_list_apple_banana_car.png)

## A setter exposes the storage mechanism

Suppose a form only needs to add an item. Passing the raw state setter gives it authority to replace the entire collection:

```jsx
function ShoppingList() {
  const [items, setItems] =
    React.useState([]);

  return (
    <AddNewItemForm
      setItems={setItems}
    />
  );
}
```

The child can now append, delete, reorder, replace, or even provide a value with the wrong shape:

```js
setItems([]);
setItems(5);
setItems((current) => [...current].reverse());
```

TypeScript can reject some wrong shapes, but it cannot express that this form is allowed to append and nothing else.

## Pass a domain action

Keep collection ownership and item construction with the parent:

```jsx
// ShoppingList.js
import React from 'react';

import AddNewItemForm from './AddNewItemForm';

function ShoppingList() {
  const [items, setItems] =
    React.useState([]);

  function addItem(rawLabel) {
    const label = rawLabel.trim();

    if (label.length === 0) {
      return;
    }

    const item = {
      id: crypto.randomUUID(),
      label,
    };

    setItems((current) => [
      ...current,
      item,
    ]);
  }

  return (
    <section>
      <h1>Shopping list</h1>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            {item.label}
          </li>
        ))}
      </ol>
      <AddNewItemForm
        onAddItem={addItem}
      />
    </section>
  );
}

export default ShoppingList;
```

```jsx
// AddNewItemForm.js
import React from 'react';

function AddNewItemForm({
  onAddItem,
}) {
  const [label, setLabel] =
    React.useState('');
  const inputId = React.useId();
  const isBlank =
    label.trim().length === 0;

  function handleSubmit(event) {
    event.preventDefault();

    if (isBlank) {
      return;
    }

    onAddItem(label);
    setLabel('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={inputId}>
        New item
      </label>
      <input
        id={inputId}
        value={label}
        required
        onChange={(event) => {
          setLabel(event.target.value);
        }}
      />
      <button
        type="submit"
        disabled={isBlank}
      >
        Add item
      </button>
    </form>
  );
}

export default AddNewItemForm;
```

The form can request one operation: add this label. It cannot erase the list or depend on its storage shape. The parent preserves invariants by trimming the label, generating the ID during the event, and using a functional update.

The callback also creates a stable boundary. The parent can later add duplicate checks, analytics, persistence, optimistic updates, or replace `useState` with a reducer without changing the form API.

## This is not a security boundary

Components in the same JavaScript application are not isolated security principals. A narrow callback cannot stop malicious code that can import other modules or access the same runtime. Its value is architectural:

- accidental misuse becomes harder;
- responsibilities are visible at the call site;
- state representation stays private;
- tests can assert domain operations rather than setter details;
- refactors affect fewer consumers.

Use actual server authorization and data validation for security.

## When passing a setter is reasonable

A setter is not inherently wrong. It can be appropriate when the child genuinely co-owns the whole value, the components are tightly colocated, or a custom Hook intentionally exposes the same state primitive.

Compare the contracts:

```jsx
<Dialog onClose={closeDialog} />

<Dialog setOpen={setOpen} />
```

If the child only needs to close the dialog, `onClose` communicates its role better and does not let it open or toggle the dialog. If the child is a complete editor for `open`, the broader setter may be accurate.

Avoid turning every possible transition into a separate callback when that creates a noisy API. A coherent set of domain actions or a reducer dispatch can scale better:

```jsx
<CartEditor
  onAddItem={addItem}
  onRemoveItem={removeItem}
  onChangeQuantity={changeQuantity}
/>
```

The design test is simple: does the prop describe what the child is responsible for, or does it expose unrelated implementation power? Prefer the smallest coherent capability that answers the child's real job.
