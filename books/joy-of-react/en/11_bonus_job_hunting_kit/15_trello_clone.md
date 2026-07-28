# Challenge: Accessible Board Movement

Build a two-column task board. Desktop pointer users can drag a card to another column, while every user can move it with explicit buttons. Cards are appended to the destination column.

## Acceptance criteria

- Store columns and cards in React state with stable IDs.
- Move a card without mutating the previous state.
- Preserve the invariant that every card appears exactly once.
- Support native desktop drag-and-drop.
- Provide visible previous/next-column buttons for keyboard, touch, and assistive-technology users.
- Announce successful moves.
- Treat drops on the current column and unknown IDs as no-ops.

Native drag-and-drop alone is not an accessible interaction. The button path is part of the core requirement, consistent with the [W3C keyboard-access principle](https://www.w3.org/WAI/fundamentals/accessibility-principles/).

## Hints

1. Write a pure `moveCard` function before adding event handlers.
2. Find the source and target columns first. If either is missing or they are equal, return the original array.
3. Put the card ID in `dataTransfer` during `dragstart`; read it during `drop`.

## Reference solution

```jsx
import * as React from 'react';

const INITIAL_COLUMNS = [
  {
    id: 'upcoming',
    title: 'Upcoming',
    cards: [
      { id: 'a', label: 'Audit keyboard navigation' },
      { id: 'b', label: 'Add loading state' },
    ],
  },
  {
    id: 'finished',
    title: 'Finished',
    cards: [
      { id: 'c', label: 'Write setup instructions' },
    ],
  },
];

function moveCard(columns, cardId, targetColumnId) {
  const sourceIndex = columns.findIndex((column) =>
    column.cards.some((card) => card.id === cardId)
  );
  const targetIndex = columns.findIndex(
    (column) => column.id === targetColumnId
  );

  if (
    sourceIndex === -1 ||
    targetIndex === -1 ||
    sourceIndex === targetIndex
  ) {
    return columns;
  }

  const card = columns[sourceIndex].cards.find(
    (item) => item.id === cardId
  );

  return columns.map((column, index) => {
    if (index === sourceIndex) {
      return {
        ...column,
        cards: column.cards.filter((item) => item.id !== cardId),
      };
    }

    if (index === targetIndex) {
      return {
        ...column,
        cards: [...column.cards, card],
      };
    }

    return column;
  });
}

function boardReducer(state, action) {
  if (action.type !== 'move') {
    return state;
  }

  const card = state.columns
    .flatMap((column) => column.cards)
    .find((item) => item.id === action.cardId);
  const target = state.columns.find(
    (column) => column.id === action.targetColumnId
  );
  const columns = moveCard(
    state.columns,
    action.cardId,
    action.targetColumnId
  );

  if (columns === state.columns) {
    return state;
  }

  return {
    columns,
    announcement: `Moved ${card.label} to ${target.title}`,
  };
}

function TaskBoard() {
  const [{ columns, announcement }, dispatch] = React.useReducer(
    boardReducer,
    {
      columns: INITIAL_COLUMNS,
      announcement: '',
    }
  );

  function handleMove(cardId, targetColumnId) {
    dispatch({
      type: 'move',
      cardId,
      targetColumnId,
    });
  }

  return (
    <main>
      <h1>Task board</h1>
      <p aria-live="polite">{announcement}</p>

      <div className="board">
        {columns.map((column, columnIndex) => (
          <section
            key={column.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleMove(
                event.dataTransfer.getData('text/plain'),
                column.id
              );
            }}
          >
            <h2>{column.title}</h2>
            <ul>
              {column.cards.map((card) => (
                <li
                  key={card.id}
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = 'move';
                    event.dataTransfer.setData(
                      'text/plain',
                      card.id
                    );
                  }}
                >
                  <span>{card.label}</span>
                  <div aria-label={`Move ${card.label}`}>
                    <button
                      type="button"
                      disabled={columnIndex === 0}
                      onClick={() =>
                        handleMove(
                          card.id,
                          columns[columnIndex - 1]?.id
                        )
                      }
                    >
                      Move left
                    </button>
                    <button
                      type="button"
                      disabled={columnIndex === columns.length - 1}
                      onClick={() =>
                        handleMove(
                          card.id,
                          columns[columnIndex + 1]?.id
                        )
                      }
                    >
                      Move right
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

export { moveCard, boardReducer };
export default TaskBoard;
```

## Edge cases and tests

Test `moveCard` as a pure function: source and destination counts change by one, all IDs remain unique, card order is preserved, and invalid moves return the same reference. In the interface, exercise pointer drop, both move buttons, a column with no cards, and rapid repeated activation.

This simplified board does not reorder within a column. A production board also needs persisted ordering, optimistic failure recovery, focus placement after movement, and a deliberate touch interaction. A mature drag-and-drop library may be safer than maintaining all input modes yourself.
