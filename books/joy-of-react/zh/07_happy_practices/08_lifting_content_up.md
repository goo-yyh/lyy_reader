# 通过组合提升内容

当中间组件接收数据只是为了继续向下传递时，就会出现属性逐层透传。Context 可以解决这个问题，但如果中间组件只负责布局，组合通常更简单。

## 逐层传递属性的版本

文章页面可能最初写成这样：

```jsx
function ArticlePage({ articleSlug }) {
  return (
    <>
      <Header />
      <MainContent
        articleSlug={articleSlug}
      />
      <footer>
        Copyright The News Inc.
      </footer>
    </>
  );
}

function MainContent({ articleSlug }) {
  return (
    <main>
      <aside>
        <SocialSharingWidget />
      </aside>
      <Article
        articleSlug={articleSlug}
      />
    </main>
  );
}
```

`MainContent` 并不解释 `articleSlug`，它之所以知道这个属性，只是因为内部写死了 `Article`。

## 传递内容，而不是内容的私有数据

让 `ArticlePage` 创建了解数据的内容，再由 `MainContent` 安排位置：

```jsx
import React from 'react';

import Header from './Header';
import SocialSharingWidget from './SocialSharingWidget';
import useArticle from './useArticle';

function ArticlePage({ articleSlug }) {
  return (
    <>
      <Header />

      <MainContent
        sidebar={
          <SocialSharingWidget
            articleSlug={articleSlug}
          />
        }
      >
        <Article
          articleSlug={articleSlug}
        />
      </MainContent>

      <footer>
        Copyright The News Inc.
      </footer>
    </>
  );
}

function MainContent({
  sidebar,
  children,
}) {
  return (
    <main>
      <aside>{sidebar}</aside>
      {children}
    </main>
  );
}

function Article({ articleSlug }) {
  const article = useArticle(articleSlug);

  if (article === undefined) {
    return <p>Loading article…</p>;
  }

  if (article === null) {
    return <p>Article not found.</p>;
  }

  return (
    <article>
      <h1>{article.title}</h1>
      <p className="subtitle">
        {article.subtitle}
      </p>
      <img
        src={article.image.src}
        alt={article.image.alt}
      />
      <div className="article-content">
        {article.content}
      </div>
    </article>
  );
}

export default ArticlePage;
```

DOM 嵌套仍然是 `main > aside + article`，变化的只有组件 API：

- `ArticlePage` 拥有文章身份并选择内容。
- `Article` 负责加载与渲染文章数据。
- `MainContent` 负责布局与语义位置。

这是单一职责原则的一种实际应用。`MainContent` 不再需要理解文章 slug、数据加载或文章数据形状。

## `children` 如何工作

嵌套 JSX 会成为 `children` 属性：

```jsx
function Frame({ children }) {
  return (
    <div className="frame">
      {children}
    </div>
  );
}

function ProfilePage({ account }) {
  return (
    <Frame>
      <Profile account={account} />
    </Frame>
  );
}
```

`ProfilePage` 创建 `Profile` 元素并提供属性，`Frame` 则把该元素作为数据接收，并决定其输出出现在哪里。这只是普通属性传递，不是 Portal，也不是另一种渲染机制。

官方的[属性传递](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)指南把 `children` 描述为可以由父组件填入任意 JSX 的插槽。`sidebar`、`header` 或 `actions` 等命名属性则能提供多个显式插槽。

## 属性、组合还是 Context

应选择能让数据流保持清晰的最小机制：

1. **直接属性：**只有少数组件需要该值，并且中间组件有充分理由了解它时最合适。
2. **组合：**中间组件只负责包装或安排了解数据的内容时很有用。
3. **Context：**许多远端后代都需要同一个动态值，并且组合会把过多装配工作推给单一调用者时很有用。

React 的 [Context 指南](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context)建议在增加 Context 前，先尝试属性或 JSX 组合。

组合不会自动带来性能优化。状态位置、变化的属性、记忆化与 React 编译器共同决定哪些工作可以跳过。应首先用组合改善职责归属与 API 边界；如果性能重要，再单独进行分析。

插槽过多也可能让页面组件承担所有细节。内容应靠近拥有所需数据的组件，布局组件则只接受自己确实负责的稳定区域。
