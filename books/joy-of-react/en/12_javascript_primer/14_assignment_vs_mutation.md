# Assignment, Identity, and Mutation

A binding associates a name with a value. Assignment changes which value a binding refers to:

```js
let status = 'idle';
status = 'loading';
```

A `const` binding cannot be reassigned:

```js
const status = 'idle';
status = 'loading';
// TypeError: Assignment to constant variable
```

`const` protects the binding, not the value.

## Object identity and mutation

Objects and arrays have identity. A property update mutates the existing object without reassigning the binding:

```js
const user = {
  name: 'Hassan',
};

user.name = 'Sujata';

console.log(user);
// { name: 'Sujata' }
```

Two bindings can refer to the same object:

```js
const first = { count: 0 };
const second = first;

second.count += 1;

console.log(first.count); // 1
console.log(first === second); // true
```

Reassignment creates a different relationship:

```js
let items = ['a'];
const originalItems = items;

items = [...items, 'b'];

console.log(items === originalItems); // false
console.log(originalItems); // ['a']
```

## Primitive values are immutable

Strings, numbers, bigints, booleans, symbols, `null`, and `undefined` are primitives. Their values cannot be mutated:

```js
let greeting = 'hello';
greeting = greeting.toUpperCase();
```

`toUpperCase` creates a new string, and assignment moves the binding to that string. It does not edit the original string.

## Shallow copies

Spread creates a new outer object or array, but nested references remain shared:

```js
const original = {
  profile: {
    name: 'Ada',
  },
};

const copy = { ...original };
copy.profile.name = 'Lin';

console.log(original.profile.name); // Lin
```

Copy each changed level to perform an immutable nested update:

```js
const updated = {
  ...original,
  profile: {
    ...original.profile,
    name: 'Grace',
  },
};
```

`structuredClone` can clone many supported data structures deeply, but cloning everything is not a substitute for modeling updates deliberately.

## `Object.freeze`

`Object.freeze` prevents top-level properties from being added, removed, or changed:

```js
const settings = Object.freeze({
  theme: 'dark',
});

settings.theme = 'light';
// TypeError in strict mode
```

Freezing is shallow. Nested objects must be frozen separately when that guarantee is required.

## Why React state uses immutable updates

React commonly uses reference changes to recognize new state and preserve render snapshots. Mutating the existing state object can make updates invisible or cause old renders to observe changed data.

```js
setUser((currentUser) => ({
  ...currentUser,
  name: 'Grace',
}));
```

The updater creates a new object and leaves the previous object unchanged.

## Practice

Update the city without mutating `user`, `user.address`, or the original `tags` array. Add the tag `"verified"` at the same time.

```js
const user = {
  name: 'Ada',
  address: {
    city: 'London',
    country: 'UK',
  },
  tags: ['admin'],
};
```

## Solution

```js
const updatedUser = {
  ...user,
  address: {
    ...user.address,
    city: 'Paris',
  },
  tags: [...user.tags, 'verified'],
};

console.log(user.address.city); // London
console.log(user.tags); // ['admin']
console.log(updatedUser.address.city); // Paris
```

Each changed branch receives a new reference. Unchanged primitive fields and the `name` binding can be reused safely.
