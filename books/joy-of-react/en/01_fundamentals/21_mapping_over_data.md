# Mapping Over Data

Suppose the contacts in a CRM are stored in a `data` array. We want to create one `<ContactCard>` element for every contact and pass its name, job, and email.

Frameworks such as Vue and Angular provide template directives for iteration. React uses regular JavaScript instead; there is no separate “React loop syntax”.

> Hint
>
> JSX can render an array directly, and React processes each element in order.
>
> If array methods are unfamiliar, review [Array Iteration Methods](../12_javascript_primer/10_array_iteration_methods.md).

## Creating elements with `.map()`

- React does not need a template directive such as `v-for` or `#each`.
- JSX can receive an array. For example, rendering `{['hello', 'world']}` produces the text `helloworld`.
- We can therefore create an array of React elements and place it into JSX.
- There are several ways to create an array; `.map()` is the most common. Call `data.map()`, return a `<ContactCard>` for each record, and place the result in the `<ul>` expression slot.
- Regular JavaScript methods such as `.slice()` and `.filter()` can select the data before JSX renders it.

Here is the complete solution:

```jsx
import ContactCard from './ContactCard';

const data = [
  {
    id: 'sunita-abc123',
    name: 'Sunita Kumar',
    job: 'Electrical Engineer',
    email: 'sunita.kumar@acme.co',
  },
  {
    id: 'henderson-def456',
    name: 'Henderson G. Sterling II',
    job: 'Receptionist',
    email: 'henderson-the-second@acme.co',
  },
  {
    id: 'aio-ghi789',
    name: 'Aoi Kobayashi',
    job: 'President',
    email: 'kobayashi.aoi@acme.co',
  },
];

function App() {
  return (
    <ul>
      {data.map((contact) => (
        <ContactCard
          key={contact.id}
          name={contact.name}
          job={contact.job}
          email={contact.email}
        />
      ))}
    </ul>
  );
}

export default App;
```

Every list element also needs a stable, unique `key`. This example uses the contact's existing `id`; the next lesson explains why keys matter.

## Implicit returns in arrow functions

The following version does not render any contact cards:

```jsx
return (
  <ul>
    {data.map((contact) => {
      <ContactCard
        name={contact.name}
        job={contact.job}
        email={contact.email}
      />
    })}
  </ul>
);
```

The callback uses braces but does not explicitly return anything. To make `.map()` receive the `<ContactCard>` element, return it:

```jsx
return (
  <ul>
    {data.map((contact) => {
      return (
        <ContactCard
          key={contact.id}
          name={contact.name}
          job={contact.job}
          email={contact.email}
        />
      );
    })}
  </ul>
);
```

Arrow functions have two common forms:

- With braces, the body can contain several statements, but it requires an explicit `return`.
- Without braces, the body is a single expression that is returned implicitly. Parentheses commonly wrap multiline JSX for readability.

See [Arrow Functions](../12_javascript_primer/05_arrow_functions.md) for more detail.

## JavaScript inside JSX inside JavaScript

React code often contains this nested structure:

```jsx
<ul>
  {items.map((item) => (
    <li key={item.id}>{item.label}</li>
  ))}
</ul>
```

The outer layer is JSX, braces open a JavaScript expression slot, and the `.map()` callback returns JSX again. The JSX compiler handles this nesting. The result is approximately equivalent to:

```js
React.createElement(
  'ul',
  {},
  items.map((item) =>
    React.createElement(
      'li',
      { key: item.id },
      item.label
    )
  )
);
```
