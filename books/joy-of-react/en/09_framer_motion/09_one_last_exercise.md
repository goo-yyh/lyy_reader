# One Last Exercise

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04.03-reading-list

Alright, let's take what we've learned so far and use it to build a more real-world UI:

As with previous exercises, we'll start with an implementation that includes all of the standard React logic, but no animation. Your job is to set up the layout animation.

Like with all layout animations, the devil is in the details here. There are a couple of things to pay attention to.

When a book is moving from the grid to the reading list, it should have a **slower transition.** Notice in the GIF above that the selected book is still moving after the grid has settled.

Also, the “Close” buttons in the reading list shouldn't jump up or down awkwardly:

And finally, like we dealt with in the `WidgetProcessor` exercise, we want to **be intentional about the order of the books.** You'll find the exact specification in the Acceptance Criteria:

**Acceptance Criteria:**

- Layout animations should be used for all book movement, including transitioning to/from the Reading List.
- A smoother, more lethargic transition should be used for books moving to the reading list. You can use the default transition for when books shift around in the grid.
- When books are removed from the reading list, the “X” buttons should smoothly slide as well, they shouldn't snap to their new position.
- When adding a new book to the reading list, it should always be added to the
  
  end
  
  of the stack.
- When dismissing a book from the reading list, it should always return to the
  
  end
  
  of the grid.

```html
import React from 'react';

import DATA from './data';

import BookGrid from './BookGrid';
import ReadingList from './ReadingList';
import styles from './BookPage.module.css';

function BookPage() {
  const [books, setBooks] = React.useState(DATA);

  function toggleBook(toggledBook) {
    const nextBooks = books.map((book) => {
      if (book.isbn !== toggledBook.isbn) {
        return book;
      }

      return {
        ...book,
        selected: !book.selected,
      };
    })
    
    setBooks(nextBooks);
  }

  const selectedBooks = books.filter(book => book.selected);
  const unselectedBooks = books.filter(book => !book.selected);

  return (
    <div className={styles.wrapper}>
      <BookGrid
        className={styles.grid}
        books={unselectedBooks}
        handleSelectBook={toggleBook}
      />
      {selectedBooks.length > 0 && (
        <ReadingList
          books={selectedBooks}
          handleRemoveBook={toggleBook}
        />
      )}
    </div>
  );
}

export default BookPage;
```

**Solution:**

> Video skipped.

> Unique layout IDs?
>
> In the earlier examples, we've guaranteed that each `layoutId` was unique to each component instance with the `useId` hook. You might be wondering why I didn't do something like that here!
>
> In this particular case, we need to *share* the layout ID across multiple components, `BookGrid` and `ReadingList`. And so, I don't *want* them to be fully unique!
>
> I suppose the “proper” thing to do would be to lift `useId()` into the parent `BookPage` component. I could then pass that unique ID down to both children, to integrate it into both layout IDs.
>
> But honestly, that seems like more trouble than it's worth. It protects us against the hypothetical scenario of rendering multiple `<BookPage>` elements, but I can't imagine a case where I'd want to do that.
>
> This is why it's good to understand the *reasoning* behind “best practices”. We can keep our code a bit simpler by bending the rules, because we know that the drawbacks don't really apply in this situation.

> Solution code
>
