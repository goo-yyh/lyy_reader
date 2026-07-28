# React 缓存

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/08-react-cache

视频摘要

之前,我们得知 [Next metadata API](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/05-metadata),并看到如何使用 `generateMetadata` 从路由段动态计算页面标题的函数:

```jsx
export async function generateMetadata({ params }) {
  const { profileId } = await params;

  const profile = await getProfileInfo(profileId);

  return {
    title: `${profile.name}’s profile`,
  };
}
```

用户访问时 `/profiles/3`, `profileId` 将等于 `"3"`,我们使用该参数获取用户的配置信息,这样我们就可以将用户的名字包括在文档标题中。

这样做很有效,但问题在于它往往造成重复工作。 构成部分本身 *also* 需要获得概况信息!

```jsx
export async function generateMetadata({ params }) {
  const { profileId } = await params;

  const profile = await getProfileInfo(profileId);

  return {
    title: `${profile.name}’s profile`,
  };
}

async function ProfilePage({ params }) {
  const { profileId } = await params;
  const profile = await getProfileInfo(profileId);

  // ✂️ Content removed for brevity
}
```

当一个用户访问这个页面时,我们会打电话 `getProfileInfo` 两次。

现在,这并不像我最初担心的那么糟糕。 那个 `generateMetadata` 函数运行 *in parallel* 向组件渲染。 两项行动大约在同一时间开始,同时进行。

这么说,还是不好 这比我们数据库的紧张程度多了一倍 这可能会对性能产生消极影响,因为即使是相同的数据库查询也可能需要可变的时间. 和链条中最薄弱的环节一样,两个查询的慢点会减缓整个请求.

幸运的是,这个问题有一个解决办法: **React.cache**.

事情是这样的:

```jsx
import React from 'react';

export const getProfileInfo = React.cache(
  async (profileId) => {
    await delay(Math.random() * 200 + 400);
    return DATA[profileId];
  }
);
```

`React.cache` 允许我们记忆一个函数,这样当函数被多次调用相同的参数时,工作就不会重复.

我所听到的最好的解释就是 [React.memo](https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.02-pure-components),但用于常规函数而不是组件。

`React.cache` 是一个 *per-request* 缓存。 它在向特定URL提出请求时旋转,一旦 HTML 发送给用户。 这意味着它不会服务于其他用户的缓存值,或者如果他们刷新页面,也不会服务于同一个用户.

这个API的酷点是 它不需要任何改变 React 代码。 我们唯一需要做的改变就是将任何可以多次调用的功能包起来.

> 视频跳过 。

你可以更多地了解 `React.cache` API 输入 [the React docs](https://react.dev/reference/react/cache).
