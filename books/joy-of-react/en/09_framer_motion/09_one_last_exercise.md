# Exercise: Animate a Reading List

Build a book browser with an available grid and a reading list. Selecting a book moves the same logical item between the two layouts.

This exercise combines stable state ordering, `layout`, `layoutId`, `LayoutGroup`, and `AnimatePresence`.

## Requirements

- Every book movement uses a shared layout animation.
- Books moving into the reading list use a slower spring than books returning to the grid.
- Remaining reading-list rows and their Remove buttons slide into place instead of snapping.
- A newly selected book is appended to the reading list.
- A removed book is appended to the available grid.
- The reading-list panel enters and exits without delaying the underlying state update.
- Multiple `BookPage` instances can coexist without sharing layout identities.
- Controls have clear accessible names and work without animation.

## Data and state

Keep ordered IDs for both destinations:

```jsx
const BOOKS = [
  { isbn: '9780143127741', title: 'Sapiens', author: 'Yuval Noah Harari' },
  { isbn: '9780062316097', title: 'The Body Keeps the Score', author: 'Bessel van der Kolk' },
  { isbn: '9780262533058', title: 'Introduction to Algorithms', author: 'Cormen et al.' },
  { isbn: '9781617294433', title: 'Grokking Simplicity', author: 'Eric Normand' },
];

const INITIAL_COLUMNS = {
  available: BOOKS.map((book) => book.isbn),
  reading: [],
};
```

## Complete solution

```jsx
import { useId, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
} from 'motion/react';
import styles from './BookPage.module.css';

const BOOKS = [
  { isbn: '9780143127741', title: 'Sapiens', author: 'Yuval Noah Harari' },
  { isbn: '9780062316097', title: 'The Body Keeps the Score', author: 'Bessel van der Kolk' },
  { isbn: '9780262533058', title: 'Introduction to Algorithms', author: 'Cormen et al.' },
  { isbn: '9781617294433', title: 'Grokking Simplicity', author: 'Eric Normand' },
];

const BOOK_BY_ID = new Map(
  BOOKS.map((book) => [book.isbn, book])
);

const INITIAL_COLUMNS = {
  available: BOOKS.map((book) => book.isbn),
  reading: [],
};

const QUICK_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 38,
};

const READING_SPRING = {
  type: 'spring',
  stiffness: 170,
  damping: 26,
};

export default function BookPage() {
  const groupId = useId();
  const [columns, setColumns] = useState(INITIAL_COLUMNS);

  function moveBook(isbn, from, to) {
    setColumns((current) => {
      if (!current[from].includes(isbn)) {
        return current;
      }

      return {
        ...current,
        [from]: current[from].filter((id) => id !== isbn),
        [to]: [
          ...current[to].filter((id) => id !== isbn),
          isbn,
        ],
      };
    });
  }

  const availableBooks = columns.available.map(
    (isbn) => BOOK_BY_ID.get(isbn)
  );
  const readingBooks = columns.reading.map(
    (isbn) => BOOK_BY_ID.get(isbn)
  );

  return (
    <LayoutGroup id={groupId}>
      <main className={styles.page}>
        <section>
          <h1>Available books</h1>
          <motion.ul layout className={styles.grid}>
            {availableBooks.map((book) => (
              <BookItem
                key={book.isbn}
                book={book}
                transition={QUICK_SPRING}
                actionLabel={`Add ${book.title} to reading list`}
                actionText="Add"
                onAction={() =>
                  moveBook(book.isbn, 'available', 'reading')
                }
              />
            ))}
          </motion.ul>
        </section>

        <AnimatePresence initial={false}>
          {readingBooks.length > 0 && (
            <motion.aside
              key="reading-list"
              layout
              className={styles.readingList}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2>Reading list</h2>
              <motion.ul layout className={styles.stack}>
                {readingBooks.map((book) => (
                  <BookItem
                    key={book.isbn}
                    book={book}
                    transition={READING_SPRING}
                    actionLabel={`Remove ${book.title} from reading list`}
                    actionText="Remove"
                    onAction={() =>
                      moveBook(book.isbn, 'reading', 'available')
                    }
                  />
                ))}
              </motion.ul>
            </motion.aside>
          )}
        </AnimatePresence>
      </main>
    </LayoutGroup>
  );
}

function BookItem({
  book,
  transition,
  actionLabel,
  actionText,
  onAction,
}) {
  return (
    <motion.li
      layout
      layoutId={`book-${book.isbn}`}
      className={styles.book}
      transition={transition}
      style={{ borderRadius: 12 }}
    >
      <motion.div layout="position" transition={transition}>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
      </motion.div>
      <button
        type="button"
        aria-label={actionLabel}
        onClick={onAction}
      >
        {actionText}
      </button>
    </motion.li>
  );
}
```

```css
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 22rem);
  gap: 2rem;
  align-items: start;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}

.readingList {
  position: relative;
  padding: 1rem;
  border: 1px solid hsl(220deg 15% 75%);
  border-radius: 1rem;
}

.stack {
  display: grid;
  gap: 0.75rem;
  padding: 0;
  list-style: none;
}

.book {
  display: grid;
  gap: 0.75rem;
  padding: 1rem;
  background: white;
  box-shadow: 0 8px 24px hsl(220deg 20% 20% / 0.12);
}
```

## Why the transition changes by destination

For a shared layout animation, the transition on the element being animated **to** controls that leg of the movement. Reading-list items use `READING_SPRING`, so selection feels deliberate. Grid items use the quicker spring when a book returns.

Every remaining reading-list item also has `layout`, so its whole row, including the Remove button, moves as one box when a sibling leaves.

## State correctness

`moveBook` removes an ID from the source and appends it to the destination. The ordering requirement is therefore true in state and DOM order, not only in the animation.

Run the interaction with reduced motion forced on. Books should jump to the same destinations in the same order, and the controls should remain understandable.
