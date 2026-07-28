# 程序路线

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.02-programmatic-routing

在大多数情况下, `<Link>` 组件是将人从一页到另一页的最佳方式。 用户毕竟熟悉超链接!

然而,有时我们不妨在程序上使用户进入一个新的网页。 例如,也许他们提交了联系表,我们想把他们带回主页:

在程序导航方面,我们可以使用 `useRouter` 自定义钩子 :

```jsx
'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

function ContactPage() {
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();

    // ✂️ Send data to server

    router.push('/');
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ✂️ Form stuff here */}
    </form>
  );
}
```

我们叫 `router.push` 有了一个新的URL——在这种情况下,我们要把他们带回主页. 这相当于他们点击一个 `<Link>` 标记——它使用相同的优化转换,不需要下载新的 HTML 文档。

它被称作"推",因为它将新的URL推到历史堆栈上;在过渡后,用户可以使用浏览器的"后"按钮返回联系页.

关于我们下一步可以做的 很酷的节目路线的更多信息 请检查 [the official docs](https://nextjs.org/docs/app/api-reference/functions/use-router).

> 不是那个路由器, *that* 路由仪!
>
> 令人困惑的是,Next中包含了两个独立的路由器:
>
> ```js
> // 🛑 Incorrect:
> import { useRouter } from 'next/router';
> // ✅ Correct:
> import { useRouter } from 'next/navigation';
> ```
>
> `next/router` 用于“页”目录,即原下一个路由器。 我们在这个模块中学到的一切 都使用新的“App路由器”,位于 `next/navigation`.
>
> 校对:Soup 如果你看到任何引用 `next/router`这意味着你正在读一个过时的资源!
