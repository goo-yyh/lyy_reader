# Keys as Element Identity

Keys are best known for identifying items in a list, but their deeper purpose is to help React distinguish one rendered position from another. Changing a key tells React that the old subtree and the new subtree represent different identities.

## Restarting a CSS animation

Suppose a price should animate whenever its value changes:

```jsx
const priceFormatter = new Intl.NumberFormat(
  'en-US',
  {
    style: 'currency',
    currency: 'USD',
  }
);

function PriceDisplay({ price }) {
  const formattedPrice =
    priceFormatter.format(price);

  return (
    <p
      className={styles.wrapper}
      aria-live="polite"
    >
      <span
        key={price}
        className={styles.animated}
      >
        {formattedPrice}
      </span>
    </p>
  );
}
```

```css
@keyframes price-enter {
  from {
    opacity: 0;
    transform: translateY(0.25rem);
  }
}

.animated {
  animation: price-enter 300ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .animated {
    animation: none;
  }
}
```

On the first render, React creates the span and the animation begins. When `price` changes, its key changes. React removes the old span and creates a new one, so the CSS animation starts again.

The `aria-live` region announces a changed price without making the animation itself meaningful. The reduced-motion query removes movement for users who request it.

## How React matches rendered work

During reconciliation, React considers an element's parent position, type, and key. When those match the previous render, React can preserve the component state and reuse compatible DOM. When the type or key changes at that position, React resets the subtree and creates new DOM as needed.

This is why stable list keys matter:

```jsx
function ContactList({ contacts }) {
  return (
    <ul>
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
        />
      ))}
    </ul>
  );
}
```

The key associates each rendered card with the contact's stable identity, even when the array is reordered. An array index is safe only when item identity and order truly cannot change.

Keys are local to their parent, not global application IDs. React also consumes `key` itself; the component does not receive it as an ordinary prop. Pass a separate prop when the child needs the same identifier.

## Resetting a subtree deliberately

A changed key resets more than animation. It discards component state and recreates the relevant DOM:

```jsx
function RecipientEditor({ recipient }) {
  return (
    <MessageForm
      key={recipient.id}
      recipient={recipient}
    />
  );
}
```

Switching recipients now clears every stateful descendant of `MessageForm`. That can prevent a draft intended for one person from appearing in another person's form.

Use this deliberately. A remount also resets selection, focus, media position, uncontrolled input values, and subscriptions in the subtree. If only one value should change, updating that value directly may be more precise.

Never generate a key with `Math.random()`, `Date.now()`, or a fresh UUID during rendering. A new key on every render causes continuous remounting, loses user state, and defeats React's ability to preserve work. Derive keys from stable domain identity.

## Keys versus effects

It is possible to toggle an animation class with state and an Effect, but that creates synchronization state whose only purpose is to mirror a prop change. A key expresses the identity change directly and needs no extra render.

Effects are still appropriate when React must synchronize with an external animation system, such as the Web Animations API or a third-party timeline. The distinction is not “keys good, effects bad”; it is whether the requirement is a declarative identity reset or an external imperative synchronization.

The official guides on [preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) and [avoiding unnecessary Effects](https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes) describe the same identity model.

Using `price` as the key works only when a new selection has a different price. The next exercise handles distinct plans that happen to cost the same amount.
