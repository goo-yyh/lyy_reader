# Object Destructuring

Object destructuring extracts properties into bindings:

```js
const user = {
  id: 'u1',
  name: 'François',
  country: 'Canada',
};

const { name, country } = user;

console.log(name); // François
console.log(country); // Canada
```

Property names determine what gets extracted; property order does not matter.

## Renaming and defaults

Use `property: localName` to avoid a naming collision or create a clearer local binding:

```js
const name = 'Application name';
const user = { name: 'Mei', role: 'admin' };

const { name: userName, role } = user;

console.log(name); // Application name
console.log(userName); // Mei
```

A default applies only when the property value is `undefined`:

```js
const settings = {
  language: undefined,
  theme: null,
};

const {
  language = 'en',
  theme = 'light',
  density = 'comfortable',
} = settings;

console.log(language); // en
console.log(theme); // null
console.log(density); // comfortable
```

`null` is an explicit value, so it does not trigger the destructuring default.

## Nested destructuring

Patterns can follow an object's shape:

```js
const order = {
  id: 'o1',
  shipping: {
    city: 'Shanghai',
    country: 'China',
  },
};

const {
  id,
  shipping: { city, country },
} = order;
```

The pattern requires `shipping` to be non-nullish. When it may be missing, provide a default object:

```js
const {
  shipping: {
    city = 'Unknown',
  } = {},
} = order;
```

This handles `shipping === undefined`, but not `shipping === null`. Normalize nullable data before destructuring when both are possible.

## Object rest

Object rest gathers the remaining own enumerable properties into a new object:

```js
const product = {
  id: 'p1',
  name: 'Keyboard',
  price: 120,
  internalCost: 75,
};

const { internalCost, ...publicProduct } = product;

console.log(publicProduct);
// { id: 'p1', name: 'Keyboard', price: 120 }
```

The copy is shallow. Nested objects remain shared references.

## Destructuring parameters

Functions often accept one options object and destructure it at the boundary:

```js
function createRequest({
  method = 'GET',
  retries = 2,
  signal,
} = {}) {
  return { method, retries, signal };
}

createRequest();
createRequest({ method: 'POST', retries: 0 });
```

The outer `= {}` handles a missing argument. Property defaults handle missing or `undefined` properties inside that object.

React components commonly destructure props:

```jsx
function IconButton({ icon: Icon, label, disabled = false }) {
  return (
    <button type="button" disabled={disabled}>
      <Icon aria-hidden="true" />
      {label}
    </button>
  );
}
```

Renaming `icon` to `Icon` creates the capitalized binding JSX requires for a component.

## Practice

Implement `summarizeUser`. It should accept no argument, support a missing `preferences` object, rename `name` to `displayName`, and default the theme to `"system"`.

```js
summarizeUser({
  name: 'Ada',
  preferences: { theme: 'dark' },
});
// { displayName: 'Ada', theme: 'dark' }

summarizeUser({ name: 'Lin' });
// { displayName: 'Lin', theme: 'system' }
```

## Solution

```js
function summarizeUser({
  name: displayName = 'Anonymous',
  preferences: {
    theme = 'system',
  } = {},
} = {}) {
  return {
    displayName,
    theme,
  };
}
```

There are two independent defaults: the outer one protects a missing function argument, and the nested one protects a missing `preferences` property.
