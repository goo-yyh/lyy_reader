# Statements and Expressions

An **expression** is JavaScript that produces a value. A **statement** is an instruction that forms part of a program's structure.

This distinction matters in JSX because braces accept expressions:

```jsx
function Greeting({ name }) {
  return <p>Hello, {name.toUpperCase()}</p>;
}
```

`name.toUpperCase()` is an expression, so its resulting string can fill that JSX slot.

## Expressions

Each of these produces a value:

```js
42;
'hello';
5 * 10;
score >= 80;
isAdmin ? 'admin' : 'member';
users.find((user) => user.id === selectedId);
```

Expressions compose. In the final example, the arrow function contains a comparison expression, the arrow function itself is an expression, and calling `find` is another expression.

Assignments and function calls are also expressions:

```js
let count = 0;

const assignedValue = (count = 3);
const loggedValue = console.log(count);

console.log(assignedValue); // 3
console.log(loggedValue); // undefined
```

An expression can produce `undefined`; producing a value does not mean the value is useful.

## Statements

Declarations, control-flow structures, and abrupt completion instructions are statements:

```js
const total = 10;

if (total > 5) {
  console.log('large');
}

for (let index = 0; index < total; index += 1) {
  // Repeated statements
}

throw new Error('Stopped');
```

Statements contain expression slots:

```text
const result = /* expression */;

if (/* expression */) {
  return /* expression */;
}
```

Any syntactically valid expression can fill such a slot, although its type or runtime behavior may still be wrong for the program.

## Expression statements

An expression can be used where a statement is expected:

```js
sendAnalyticsEvent();
count += 1;
```

These are **expression statements**. The program evaluates the expression and then discards its result. The expression and its surrounding statement remain distinct concepts.

Object literals expose an important grammar ambiguity:

```js
({ status: 'ready' });
```

The parentheses force `{ status: 'ready' }` to be parsed as an object expression. At the start of a statement, bare braces normally introduce a block.

## Why statements cannot go in JSX braces

An `if` statement does not produce a value, so this is invalid:

```text
function Status({ isOnline }) {
  return (
    <p>
      {if (isOnline) { 'Online' } else { 'Offline' }}
    </p>
  );
}
```

Use a conditional expression before or inside the JSX:

```jsx
function Status({ isOnline }) {
  const label = isOnline ? 'Online' : 'Offline';

  return <p>{label}</p>;
}
```

The ternary expression produces one of two strings. Complex control flow is usually clearer before the returned JSX.

## Practice

Classify the meaningful parts of this code as statements or expressions, then fix the JSX:

```text
function Price({ amount, discounted }) {
  return (
    <strong>
      {if (discounted) { amount * 0.8 } else { amount }}
    </strong>
  );
}
```

## Solution

The function declaration and `return` are statements. `amount`, `discounted`, `amount * 0.8`, and the JSX element are expressions. Replace the `if` statement with a conditional expression:

```jsx
function Price({ amount, discounted }) {
  const finalAmount = discounted ? amount * 0.8 : amount;

  return <strong>{finalAmount}</strong>;
}
```

Calculating `finalAmount` first gives the JSX a simple expression while keeping the pricing rule easy to test.
