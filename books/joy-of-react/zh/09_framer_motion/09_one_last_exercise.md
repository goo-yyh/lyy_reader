# 最后一场演习

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04.03-reading-list

好吧,让我们拿我们到目前为止学到的 并利用它来建立一个更真实的世界UI:

和之前的练习一样,我们从一个包括所有标准的执行开始 React 逻辑,但没有动画。 你的工作是设置布局动画.

和所有布局动画一样,魔鬼在这里的细节中. 有一些事情需要注意。

当一本书从网格移动到阅读列表时,应该有一个 **slower transition.** 上面的 GIF 中通知, 选中的书在网格确定后仍在移动 。

另外,阅读列表中的“关闭”按钮不应该尴尬地跳上或跳下:

最后,就像我们处理 `WidgetProcessor` 锻炼,我们想 **be intentional about the order of the books.** 在“接受标准”中可以找到确切的规格:

**Acceptance Criteria:**

- 所有图书的移动,包括向阅读列表/从阅读列表过渡,都应该使用布局动画.
- 向阅读列表移动的书籍应当使用更平稳,更松散的过渡. 当图书在网格中转动时,您可以使用默认的过渡.
- 当书籍从阅读列表中删除时,“X”按钮也应顺利滑动,它们不应该急转直下。
- 在阅读列表中添加新书时,应当始终添加到
  
  结束
  
  堆叠。
- 当将一本书从阅读列表中除名时,应该总是回到
  
  结束
  
  电网。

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

> 视频跳过 。

> 独一无二的布局 ID ?
>
> 在早期的例子中,我们保证 `layoutId` 每个组件都独有 `useId` 钩子. 你可能想知道我为什么不做这种事!
>
> 在这种情况下,我们需要 *share* 跨越多个组件的布局 ID, `BookGrid` 和 `ReadingList`所以,我没有 *want* 他们完全独一无二!
>
> 我认为,“适当”的做法是提高 `useId()` 输入父目录 `BookPage` 组件。 我可以把独有的ID传递给两个孩子, 将它融入两个版式的ID。
>
> 但老实说 这似乎比它更麻烦 它可以保护我们免受 假设的情景 使多重 `<BookPage>` 元素,但我不能想象一个案例 在那里我想这样做。
>
> 这就是为什么它很好理解 *reasoning* “最佳做法”的背后。 我们可以通过弯曲规则来保持我们的代码简单一些,因为我们知道缺点并不真正适用于这种情况.

> 解决方案代码
>
