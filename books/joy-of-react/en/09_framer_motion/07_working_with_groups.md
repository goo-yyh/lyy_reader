# Coordinating Groups and Presence

Layout animation becomes more demanding when several independent components change each other’s geometry, or when elements enter and leave a collection. `LayoutGroup` and `AnimatePresence` coordinate these cases.

## Move a stable item between containers

Imagine a processor with an inbox and an outbox. Every widget needs a durable ID:

```jsx
const WIDGETS = [
  { id: 'alpha', label: 'Alpha' },
  { id: 'bravo', label: 'Bravo' },
  { id: 'charlie', label: 'Charlie' },
  { id: 'delta', label: 'Delta' },
];
```

Rendering the same widget identity in either container creates a shared transition:

```jsx
import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';

export default function WidgetProcessor() {
  const groupId = useId();
  const [processedIds, setProcessedIds] = useState([]);

  const unprocessed = WIDGETS.filter(
    (widget) => !processedIds.includes(widget.id)
  );
  const processed = processedIds.map((id) =>
    WIDGETS.find((widget) => widget.id === id)
  );

  function toggle(widgetId) {
    setProcessedIds((current) =>
      current.includes(widgetId)
        ? current.filter((id) => id !== widgetId)
        : [...current, widgetId]
    );
  }

  return (
    <LayoutGroup id={groupId}>
      <WidgetColumn
        heading="Inbox"
        widgets={unprocessed}
        onToggle={toggle}
      />
      <WidgetColumn
        heading="Outbox"
        widgets={processed}
        onToggle={toggle}
      />
    </LayoutGroup>
  );
}

function WidgetColumn({ heading, widgets, onToggle }) {
  return (
    <section>
      <h2>{heading}</h2>
      <div className="widget-grid">
        {widgets.map((widget) => (
          <motion.button
            layout
            layoutId={`widget-${widget.id}`}
            key={widget.id}
            type="button"
            onClick={() => onToggle(widget.id)}
          >
            {widget.label}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
```

The item’s data ID, React key, and Motion layout ID all remain stable when the item moves. The two columns render separate DOM nodes, but Motion sees one visual widget crossing containers.

The `LayoutGroup` has two jobs:

- It tells related layout components to coordinate measurements when one re-render affects another.
- Its `id` namespaces descendant `layoutId` values so another processor instance cannot interfere.

## Reordering is business state

Animation should reflect ordering logic, not invent it. If a processed widget belongs at the end of the outbox, update the state array so it is last. Motion then animates the resulting reorder.

Do not sort only through transforms. The DOM order must match the visual order for keyboard navigation, screen readers, copying, and future state updates.

## Animate removal with `AnimatePresence`

React normally removes a deleted item immediately. `AnimatePresence` retains the exiting node until its `exit` animation completes:

```jsx
import { AnimatePresence, motion } from 'motion/react';

function NotificationList({ notifications }) {
  return (
    <motion.ul layout style={{ position: 'relative' }}>
      <AnimatePresence initial={false} mode="popLayout">
        {notifications.map((notification) => (
          <motion.li
            layout
            key={notification.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            {notification.message}
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
```

`mode="popLayout"` removes the exiting item from document flow immediately, so remaining items can move to their new layout while the old item fades in place. Give the parent a non-static position because popped elements use absolute positioning.

## Presence modes

`AnimatePresence` supports:

- `"sync"`: entering and exiting animations begin together.
- `"wait"`: the entering child waits for the exiting child; only one child at a time is supported.
- `"popLayout"`: exiting children leave flow so siblings can reflow immediately.

Choose a mode based on layout semantics. A wizard that swaps one step may use `wait`; a removable list often benefits from `popLayout`; independent overlays can use the default `sync`.

If a custom component is an immediate child of `AnimatePresence` in `popLayout` mode, it must forward the provided ref to the DOM node that Motion should pop from layout.

## Interruptions

Motion springs can retarget while moving, but rapid state changes still need coherent business rules:

- Disable a mutation control while the same server mutation is pending.
- Allow local reversible interactions when every intermediate state is valid.
- Never delay state correctness solely so an animation can finish.

An animation that is interrupted should converge on the latest state. Test rapid input, not only one slow click at a time.

See [`LayoutGroup`](https://motion.dev/docs/react-layout-group) and [`AnimatePresence`](https://motion.dev/docs/react-animate-presence) for the complete APIs.
