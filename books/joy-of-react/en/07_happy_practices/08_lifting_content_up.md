# Lifting Content Through Composition

Prop drilling occurs when intermediate components receive data only to pass it farther down. Context can solve that problem, but composition is often simpler when an intermediate component only controls layout.

## The prop-drilling version

An article page might begin like this:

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

`MainContent` does not interpret `articleSlug`. It knows about the prop only because `Article` is hardcoded inside it.

## Pass the content, not its private data

Let `ArticlePage` create the data-aware content and let `MainContent` position it:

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

The DOM nesting remains `main > aside + article`. Only the component API changed:

- `ArticlePage` owns the article identity and chooses the content.
- `Article` owns loading and rendering article data.
- `MainContent` owns layout and semantic placement.

This is a practical form of single responsibility. `MainContent` no longer needs to understand article slugs, fetching, or the shape of article data.

## How `children` works

Nested JSX becomes the `children` prop:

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

`ProfilePage` creates the `Profile` element and supplies its props. `Frame` receives that element as data and chooses where its output appears. This is ordinary prop passing, not a portal or a separate rendering mechanism.

The official guide to [passing props](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children) describes `children` as a slot that a parent can fill with arbitrary JSX. Named props such as `sidebar`, `header`, or `actions` provide multiple explicit slots.

## Props, composition, or Context?

Choose the smallest mechanism that keeps data flow clear:

1. **Direct props:** best when only a few components need the value and intermediate components have a meaningful reason to know it.
2. **Composition:** useful when an intermediate component only wraps or positions data-aware content.
3. **Context:** useful when many distant descendants need the same dynamic value and composition would push too much assembly into one caller.

React's [Context guidance](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context) recommends trying props or JSX composition before adding Context.

Composition is not automatically a performance optimization. State location, changing props, memoization, and the React compiler determine which work can be skipped. Use composition first to improve ownership and API boundaries; profile separately if performance matters.

Too many slots can also make a page component responsible for every detail. Keep content close to the component that has the required data, and let layout components accept only the stable regions they genuinely own.
