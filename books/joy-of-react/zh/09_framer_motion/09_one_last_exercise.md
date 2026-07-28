# 练习：为阅读清单添加动画

构建一个包含可选书籍网格与阅读清单的界面。选择书籍后，同一个逻辑对象会在两种布局之间移动。

这个练习会组合稳定状态顺序、`layout`、`layoutId`、`LayoutGroup` 与 `AnimatePresence`。

## 要求

- 每次书籍移动都使用共享布局动画。
- 书籍进入阅读清单时使用比返回网格更缓慢的弹簧。
- 阅读清单剩余行及其移除按钮应滑动到位，而不是跳动。
- 新选择的书籍追加到阅读清单末尾。
- 移除的书籍追加到可选网格末尾。
- 阅读清单面板进入与退出时，不拖延底层状态更新。
- 多个 `BookPage` 实例可以共存，而且不会共享布局身份。
- 控件拥有清晰的无障碍名称，而且没有动画时仍能工作。

## 数据与状态

为两个目标保存有序 ID：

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

## 完整解答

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

## 为什么过渡随目标变化

共享布局动画由动画**目标**元素上的过渡控制这一段移动。阅读清单项目使用 `READING_SPRING`，因此选中动作更从容。书籍返回时，网格项目使用更快速的弹簧。

每个仍在阅读清单中的项目也带有 `layout`，因此兄弟元素离开时，整行及其移除按钮都会作为一个盒子移动。

## 状态正确性

`moveBook` 会从来源移除 ID，再把它追加到目标。因此排序要求真实存在于状态与 DOM 顺序中，而不只存在于动画里。

强制启用减少动态效果后再次运行交互。书籍应按相同顺序立即到达相同目标，控件也必须继续容易理解。
