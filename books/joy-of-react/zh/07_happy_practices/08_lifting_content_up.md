# 提升内容

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/04-lifting-content-up

视频摘要

我觉得这个模块到目前为止 是一个混合 开眼的实现, 和这些实现的 心灵的熔融影响。 这个教训也不例外。 我们没有引入一个复杂的API 或做任何完全不同的事情, 但这是相当令人困惑的 尽管如此!

情况是这样的:我们正在建立一个新闻网站,在显示具体文章的网页上工作. 该构成部分是: `articleSlug` prop,是当前文章的独有标识符.

顶层部分, `ArticlePage`,看起来像这样:

```jsx
function ArticlePage({ articleSlug }) {
  return (
    <>
      <Header />

      <MainContent articleSlug={articleSlug} />

      <footer>
        Copyright “The News” Inc.
      </footer>
    </>
  );
}
```

`MainContent` 包括一个具有社会共享链接的浮动侧边栏,以及文章本身:

```jsx
function MainContent({ articleSlug }) {
  return (
    <main>
      <aside>
        <SocialSharingWidget />
      </aside>
      <Article articleSlug={articleSlug} />
    </main>
  );
}
```

终于 `Article` 使标题/图像/内容:

```jsx
function Article({ articleSlug }) {
  const article = useArticle(articleSlug);

  if (!article) {
    return (
      <p>No Article found</p>
    )
  }

  return (
    <article>
      <h2>{article.title}</h2>
      <p className="subtitle">{article.subtitle}</p>

      <img
        className="article-img"
        src={article.image.src}
        alt={article.image.alt}
      />

      <div className="article-content">
        {article.content}
      </div>
    </article>
  );
}
```

(在真正的应用程序, `useArticle` 自定义钩子会发出网络请求, 以获取文章的相关数据, 因为文章具有独特的弹片 。 在这个虚构的例子中,我们返回了一篇关于一个逃出来的水獭成为侦探的硬码无稽之谈的文章. )

这个代码对我来说最突出的是 `MainContent` 组件。 它会漏掉 `articleSlug` 道具随身携带,不积极使用.

在最后一个模块中,我们看到如何使用 **React context** 来解决这个问题。 基本上,我们会创造一个 `Provider` 顶端( 内侧) `ArticlePage`),并使用上下文 `Article` 组件, 绕行 `MainContent` 完全没有。

但是,嗯,我想,如果有一个简单的选择在这里... 如果我们能通过 `articleSlug` 直接向 `<Article>` 无需使用上下文,也无需通过中间组件进行线程连接?

你在本课上的使命是戳破这个例子,看看能不能找到解决的方法.

这是一个非常开放的挑战,所以让我们来谈谈一些基本规则。 它们列于下文“接受标准”。

> 视频跳过 。

花几分钟看看能不能重构这个代码. 正如我在视频中所说的, **I don't expect you to be able to solve this!** 这里的价值在于花几分钟时间来思考这个问题,对问题进行推敲和推敲.

**Acceptance Criteria:**

- 重构代码
  
  条款
  
  收到
  
  条块
  
  直接道具:不使用上下文,也不通过中间元件对道具进行分泌.
- 那个 DOM 结构不应该改变。
- 我们不能完全删除一个组件。 例如,不允许你“出现”
  
  条款Page
  
  和
  
  主要内容
  
  变成单个组件。
- 这不是什么花招 习惯钩,你不用碰
  
  使用条
  
  或使用其他任何定制钩子。

好吧,让我们打破这一点。

视频摘要

因此,我们得到了一些相当繁重的限制。 我们被告知,我们不能使用上下文,我们不能通过中间组件漏出数据.

那么我们唯一真正的选择是 `<Article>` 要创建的元素 `ArticlePage` 组件 :

```diff
function ArticlePage({ articleSlug }) {
  return (
    <>
      <Header />

      <MainContent articleSlug={articleSlug} />

+     <Article articleSlug={articleSlug} />

      <footer>
        Copyright “The News” Inc.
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
-     <Article articleSlug={articleSlug} />
    </main>
  );
}
```

当我们把元素这样移动,它 *does* 解决这个问题,但它提出了一个新的问题:我们已经改变了 DOM 结构!

过去 `<article>` 内在 `<main>`:

```html
<div id="root">
  <header>...</header>
  <main>
    <aside>...</aside>
    <article>...</article>
  </main>
  <header>footer</header>
</div>
```

现在,虽然,它作为一个兄弟存在:

```html
<div id="root">
  <header>...</header>
  <main>
    <aside>...</aside>
  </main>
  <article>...</article>
  <header>footer</header>
</div>
```

除了(略微)打破我们的布局外,这也意味着我们已经改变了我们文件的语义,而不是为了更好.

我想要的是给 `<article>` DOM 节点仍可在 `<main>`,但为了 `<Article>` React 将在 `ArticlePage`.

我们可以通过利用 `children` 道具 :

```jsx
function ArticlePage({ articleSlug }) {
  return (
    <>
      <Header />

      {/*
        Move <Article> so that it's a child of
        the <MainContent> element:
      */}
      <MainContent>
        <Article articleSlug={articleSlug} />
      </MainContent>

      <footer>
        Copyright “The News” Inc.
      </footer>
    </>
  );
}

function MainContent({ children }) {
  return (
    <main>
      <aside>
        <SocialSharingWidget />
      </aside>
      {/* Create a “slot” for arbitrary React elements */}
      {children}
    </main>
  );
}
```

通过这种方式,我们保留了同样的 DOM 我们最初的结构,但我们改变了 *React* 结构 `<Article>` 正在由 `ArticlePage` 组件。

这个策略被称为: *lifting content up*.

就个人而言,这个策略让我的大脑有点痛. 感觉不合适! 但不知何故它会吗?

问题的一部分是,我们常常认为 *parents* 和 *children*这就是我们的想法 DOM 节点。 但还有 *another* 重要关系 React: **owners** 和 **ownees**.

这是一个基本的概念;我们看到这种关系 [all over](https://github.com/facebook/react/search?q=owner) 联合国 React 密码库

当 a React 要素是在某一构成部分内产生的,我们说,该构成部分“拥有”该要素。 由它决定道具应该是什么.

因此,这种重组并没有改变父母/子女的关系。 DOM不过... *has* 更改哪个组件拥有该 `<Article>` 元素! 把元素抬起来 让它归我所有 `ArticlePage`我们正在改变哪个部分负责设置道具 并彻底解决手头的问题

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import Header from './Header';
> import SocialSharingWidget from './SocialSharingWidget';
> import useArticle from './use-article.js';
>
> function ArticlePage({ articleSlug }) {
>   return (
>     <>
>       <Header />
>
>       <MainContent>
>         <Article articleSlug={articleSlug} />
>       </MainContent>
>
>       <footer>Copyright “The News” Inc.</footer>
>     </>
>   );
> }
>
> function MainContent({ children }) {
>   return (
>     <main>
>       <aside>
>         <SocialSharingWidget />
>       </aside>
>       {children}
>     </main>
>   );
> }
>
> function Article({ articleSlug }) {
>   const article = useArticle(articleSlug);
>
>   if (!article) {
>     return <p>No Article found</p>;
>   }
>
>   return (
>     <article>
>       <h2>{article.title}</h2>
>       <p className="subtitle">
>         {article.subtitle}
>       </p>
>
>       <img
>         className="article-img"
>         src={article.image.src}
>         alt={article.image.alt}
>       />
>
>       <div className="article-content">
>         {article.content}
>       </div>
>     </article>
>   );
> }
>
> export default ArticlePage;
> ```

> 重组赢家!
>
> 在这个教训中,我们一直在试图解决一个具体问题,即: `articleSlug` 值为 `Article` 组件。
>
> 我们的解决方案是重塑 `MainContent` 组件 :
>
> ```jsx
> function MainContent({ children }) {
>   return (
>     <main>
>       <aside>
>         <SocialSharingWidget />
>       </aside>
>       {children}
>     </main>
>   );
> }
> ```
>
> 让我们忘记手头的问题, 考虑这个重心本身的优点。 你觉得怎么样?
>
> 我个人认为这是个进步! 如果我们从 [Spectrum of Components 👀](https://courses.joshwcomeau.com/joy-of-react/04-component-design/01-spectrum-of-components)我们把这个部件滑到 通用/可重复的一面 感觉更合适
>
> 假设我们的新闻网站也有一个“机密”栏目。 我们可以重用这个相同的组件, 把它包装成同一个语义结构 + 包括社交分享部件!
>
> ```jsx
> <MainContent>
>   <Classifieds />
> </MainContent>
> ```

> 所有元素都有主人吗?
>
> 我在上面的录像中提到 *most* React 元素有一个所有者。 你可能会想: 在什么情况下 React 要素 *not* 有主人吗?
>
> 我只能想到一个共同的例子: 我们传递给 `root.render`:
>
> ```jsx
> // index.js
> import React from 'react';
> import { createRoot } from 'react-dom/client';
>
> const container = document.querySelector('#root');
> const root = createRoot(container);
>
> root.render(
>   <div>Hello World!</div>
> );
> ```
>
> 在这个例子中, `<div>` 没有车主,因为它不是在部件内制造的。
>
> 但实际上,几乎所有的 JSX 我们的写作将由一些组件拥有。
