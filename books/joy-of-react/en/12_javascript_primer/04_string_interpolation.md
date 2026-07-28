# Template Literals and String Interpolation

Template literals use backticks and can evaluate expressions inside `${...}`:

```js
const userName = 'Mai';
const greeting = `Hello, ${userName}!`;

console.log(greeting); // Hello, Mai!
```

The interpolation slot accepts any expression, as described in [Statements and Expressions](./03_statements_vs_expressions.md):

```js
const quantity = 3;
const unitPrice = 12;

const message = `${quantity} items cost $${quantity * unitPrice}.`;
```

The expression is evaluated first, and its result is converted to a string. Objects normally become `"[object Object]"`, so format structured values deliberately.

## Multiline strings

Template literals preserve line breaks:

```js
const message = `First line
Second line`;

console.log(message);
```

Indentation inside the backticks is also preserved. When generating user-visible text, check that source-code indentation does not add unwanted spaces.

## Escaping special sequences

Prefix a backtick with a backslash to escape it. Write a backslash before `${` when the interpolation marker should appear literally:

```js
const documentation = `Write \`Hello\` and \${name}.`;

console.log(documentation);
// Write `Hello` and ${name}.
```

Template literals do not make untrusted content safe for HTML, SQL, shell commands, or URLs. Use the escaping or parameterization API required by the destination. For query strings, use `URLSearchParams` rather than manually interpolating raw input.

## Practice

Create the sentence `"Ada has 3 unread messages."` from this data. Use a template literal and make the noun singular when `unreadCount` is `1`.

```js
const user = {
  name: 'Ada',
  unreadCount: 3,
};
```

## Solution

```js
const user = {
  name: 'Ada',
  unreadCount: 3,
};

const noun = user.unreadCount === 1 ? 'message' : 'messages';
const summary = `${user.name} has ${user.unreadCount} unread ${noun}.`;

console.log(summary);
```

Both interpolation slots contain expressions. The grammatical choice is calculated separately so the final template remains readable.
