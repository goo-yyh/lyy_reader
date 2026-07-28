# 在下一个中使用悬念

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.05-suspense-in-next

正如我们所见 [Sole&Ankle example](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.01-exciting-new-world),进入 Suspense in Next 的主要途径是 `loading.js`.

当我们创建一个名为 `loading.js` 并把它放在旁边 `page.js`,下一个将自动将两者包裹在悬时边界中。 在某个地方 Next.js 代码库,可能有些代码看起来是这样的:

```jsx
function NextApp({ params, LoadingComponent, PageComponent }) {
  if (LoadingComponent) {
    return (
      <React.Suspense
        fallback={<LoadingComponent params={params} />}
      >
        <PageComponent params={params} />
      </React.Suspense>
    )
  }

  return (
    <PageComponent params={params} />
  );
}
```

通过创建 `loading.js` 组件,我们选择使用休眠。

**Hang on a second, though…** 我之前提到悬疑API有两个部分:

1. 创建暂停边界
  
  <React.Suspense>
  
  .
2. 广播边界内组件的装载状态 。

建立边界只是故事的一半。 我们还需要一种方法,让边界内的部件说“嘿,不要变形! 我还在等待数据”。

我们要怎么做呢? Next.js我们需要抛出一个承诺的地方吗?

**Fortunately not.** React 服务器组件在此保存此日 。

我们再看看 `page.js` 项目组成部分:

```jsx
// /src/app/shop/[categorySlug]/page.js
import React from 'react';

import { getShoesForCategory } from '@/helpers/data';
import ShoeGrid from '@/components/ShoeGrid';

async function CategoryPage({ params }) {
  const { categorySlug } = await params;
  const shoes = await getShoesForCategory(categorySlug);

  return <ShoeGrid shoes={shoes} />;
}

export default CategoryPage;
```

这个组件是服务器组件,因为它不包括 `"use client"` 指令。 这意味着它只会在服务器上制造。

在很多方面,服务器组件比客户端组件简单. 他们从不重新投降;他们第一次变身后,就完成了.

服务器组件也被允许使用 *asynchronous*注意到我们正在使用 `async` 函数定义中的关键词 。 这意味着,当我们实现这个组成部分时,我们得到一个承诺,这个承诺将在数据对比完成并实现该组成部分之后得到解决。

**With Server Components, React can use the *构成部分本身* to track whether the component is ready or not.** 🤯

我知道,这些东西真的很复杂, 而且我可能失去很多你。 但这是重要的外卖: 当我们使用 React 服务器组件, 带有悬念, 东西“ Just WorkTM ” 。 我们不需要使用任何特殊的图书馆,我们不需要 `throw` 任何东西。 当我们把Aync服务器组件放在悬浮边界内 React 将暂停,直到它完成渲染。

对我来说,这些现代的作品 多么完美。 这不是意外; React 团队无疑非常努力地想出一个团结的现代API套房. 但是我的上帝,这是一件美事。
