# Exercise: Complete a Widget Processor

Build a two-column processor in which every widget has a stable identity and can move between an inbox and an outbox.

## Behavior

- Clicking a widget moves it to the end of the other column.
- “Process next” moves the final inbox widget to the end of the outbox.
- “Revert first” moves the first outbox widget to the end of the inbox.
- A bulk control does nothing when its source column is empty.
- Movement between columns and reordering within a column use layout animation.
- Multiple processor instances can appear on one page without sharing layout identities.
- The DOM order matches the visible order.

## State model

Store ordered IDs for each column. One state object keeps the move atomic:

```jsx
const INITIAL_COLUMNS = {
  inbox: ['A1', 'B2', 'C3', 'D4', 'E5', 'F6'],
  outbox: [],
};
```

## Complete solution

```jsx
import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import styles from './WidgetProcessor.module.css';

const INITIAL_COLUMNS = {
  inbox: ['A1', 'B2', 'C3', 'D4', 'E5', 'F6'],
  outbox: [],
};

const SPRING = {
  type: 'spring',
  stiffness: 360,
  damping: 32,
};

export default function WidgetProcessor() {
  const groupId = useId();
  const [columns, setColumns] = useState(INITIAL_COLUMNS);

  function move(widgetId, from, to) {
    setColumns((current) => {
      if (!current[from].includes(widgetId)) {
        return current;
      }

      return {
        ...current,
        [from]: current[from].filter((id) => id !== widgetId),
        [to]: [
          ...current[to].filter((id) => id !== widgetId),
          widgetId,
        ],
      };
    });
  }

  function processNext() {
    const widgetId = columns.inbox.at(-1);

    if (widgetId) {
      move(widgetId, 'inbox', 'outbox');
    }
  }

  function revertFirst() {
    const widgetId = columns.outbox[0];

    if (widgetId) {
      move(widgetId, 'outbox', 'inbox');
    }
  }

  return (
    <LayoutGroup id={groupId}>
      <div className={styles.processor}>
        <WidgetColumn
          heading="Inbox"
          widgetIds={columns.inbox}
          onMove={(widgetId) =>
            move(widgetId, 'inbox', 'outbox')
          }
        />

        <div className={styles.actions}>
          <button
            type="button"
            disabled={columns.inbox.length === 0}
            onClick={processNext}
          >
            Process next
          </button>
          <button
            type="button"
            disabled={columns.outbox.length === 0}
            onClick={revertFirst}
          >
            Revert first
          </button>
        </div>

        <WidgetColumn
          heading="Outbox"
          widgetIds={columns.outbox}
          onMove={(widgetId) =>
            move(widgetId, 'outbox', 'inbox')
          }
        />
      </div>
    </LayoutGroup>
  );
}

function WidgetColumn({ heading, widgetIds, onMove }) {
  return (
    <section className={styles.column}>
      <h2>{heading}</h2>
      <div className={styles.grid}>
        {widgetIds.map((widgetId) => (
          <motion.button
            layout
            layoutId={`widget-${widgetId}`}
            key={widgetId}
            type="button"
            className={styles.widget}
            transition={SPRING}
            onClick={() => onMove(widgetId)}
            aria-label={`Move widget ${widgetId}`}
          >
            {widgetId}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
```

```css
.processor {
  display: grid;
  grid-template-columns: minmax(12rem, 1fr) auto minmax(12rem, 1fr);
  gap: 1rem;
  align-items: center;
}

.column {
  min-height: 14rem;
  padding: 1rem;
  border: 1px solid hsl(220deg 15% 75%);
  border-radius: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4rem, 1fr));
  gap: 0.75rem;
}

.actions {
  display: grid;
  gap: 0.5rem;
}

.widget {
  min-height: 4rem;
}
```

## Why this state shape works

The `move` function is the only operation that changes membership. It removes the ID from the source and appends it to the destination in one state update. Every caller receives the narrower capability it needs rather than the raw state setter.

The group ID namespaces local layout IDs. Each widget’s data ID remains the React key and the stable portion of its `layoutId`, so Motion connects the correct nodes.

## Verification

Test:

- Empty-column controls.
- Rapid alternating moves.
- Clicking an individual item after bulk moves.
- Two processors rendered side by side.
- Tab order after every move.
- Reduced-motion mode.

Animation is correct only when the ordered state and accessible interaction remain correct without it.
