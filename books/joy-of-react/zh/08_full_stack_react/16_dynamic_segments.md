# 动态片段

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.03-dynamic-segments

视频摘要

网络上的一个共同公约是将独特的ID嵌入URL. 例如,在Twitter上,格式是 `twitter.com/[handle]`时, `handle` 是每个用户唯一的ID。

不管他们的手柄是什么, 我们制造相同的布局,相同的组件。 但是这个手柄是用来拉动我们需要的所有数据,作为这个观点的内容.

接下来我们怎么做这种事?

我创建了自己的迷你社交网络,其组成部分如下:

```jsx
// /src/app/profiles/1/page.js
import React from 'react';
import { Globe } from 'react-feather';

import { getProfileInfo } from '../../../helpers';

async function ProfilePage() {
  const profile = await getProfileInfo('1');

  return (
    <main>
      {/* UI stuff here */}
    </main>
  );
}

export default ProfilePage;
```

在真正的应用中, `getProfileInfo` 将执行一个数据库呼叫。 在这个应用程序中,它是一个Aync函数,它等待~500ms然后从 a 中提取一个值 JS 对象。

这是服务器组件,所以没有 JS 将会运行在客户端。

就目前情况而言,我已经对两件事做了硬码:

- 该页面的目录是
  
  /简介/ 页:1
  
  .
- 我们打电话来
  
  获取Profile信息
  
  带字符串
  
  "1"
  
  .

为了让这个工作为 *any* Profile ID, 我们将使用下一个叫做 *Dynamic Segments*.

首先,我会更新目录名称 `[profileId]`:

![](../../images/08_full_stack_react_16_01_profile_id_directory.png)

通过增加方括号,我们告诉Next 这是一个动态段。 基本上,一个可以匹配任意字符串的包罗万象的路由,并用一个叫做 `profileId`.

然后,在我们内部,我们将增加一个 `params` 道具 :

```jsx
async function ProfilePage({ params }) {
  const profile = await getProfileInfo(params.profileId);

  return (
    <main>
      {/* UI stuff here */}
    </main>
  );
}
```

记住,在下一页的页面组件中, 我们不是提供它们的。 我们没有加一个 `<ProfilePage />` 到处都是元素! 是这个框架给我们带来了这个组成部分。 当它出现时,它包括一些有用的道具.

`params` 是收集所有动态片段的对象。 如果我们登出它,我们会看到:

```json
// When visiting localhost:3001/profiles/josh
{
  "profileId": "josh"
}
```

我们可以有 尽可能多的动态部分,我们想要。 例如,我可以增加另一个子目录:

![](../../images/08_full_stack_react_16_02_directory_with_mood.png)

现在我可以去拜访了 `/profiles/josh/happy`和我们的 `params` 对象将收集两个密钥/值对 :

```json
{
  "profileId": "josh",
  "mood": "happy"
}
```

最后,我们也可以进入 *query params* 使用 `searchParams` 道具 :

```jsx
async function ProfilePage({
  params,
  searchParams,
}) {
  const profile = await getProfileInfo(params.profileId);

  return (
    <main>
      {/* UI stuff here */}
    </main>
  );
}
```

我们来的时候 `/profiles/josh?campaign=halloween`例如, `searchParams` 将包含此查询参数:

```json
{
  "campaign": "halloween",
}
```

能够访问路由和查询参数是任何全网框架的关键部分。 我见过很多,很多不同的执行, 跨框架和语言。 我必须说,我认为Next的解决方案是我最喜欢的。 它的威力非常强大,同时也相当直截了当,相对容易理解。

正如我所提到的,下一个路由兔洞走得很深, 但即使你从来没有学过其他的路由 在下一个路由,我们已经覆盖足够 你可以建造一些 *really* 酷东西!

> 视频跳过 。

此视频的代码可见于 Github:

- github.com/乐于反应/下一条路线-demo

您也可以在 [the Next.js documentation](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes).

> A. 下一份中的最新情况 15
>
> 截止到下15年 `params` 和 `searchParams` 有必要 `await`- 编:
>
> ```jsx
> async function ProfilePage({
>   params,
>   searchParams,
> }) {
>   const { profileId } = await params;
>   const { campaign } = await searchParams;
>
>   const profile = await getProfileInfo(profileId);
> }
> ```
>
> 这一改动是针对 [next-routing-demo repo](https://github.com/joy-of-react/next-routing-demo).
>
> 如果你有不使用旧的工程 `await` 关键词,你可以 [use the official codemod](https://nextjs.org/docs/messages/sync-dynamic-apis#possible-ways-to-fix-it) 自动更新您的代码。 我用在博客上,
