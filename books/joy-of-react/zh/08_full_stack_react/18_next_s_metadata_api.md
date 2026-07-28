# 下一个元数据 API

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/05-metadata

视频摘要

目前为止我们所看到的所有项目都漏掉了一件很重要的事: **a title!**

![Screenshot of the previous exercise, showing a Chrome window with a nameless tab](../../images/08_full_stack_react_18_01_screenshot_of_the_previous_exercise_showing_a_chrome_window_with_a_nameless_tab.png)

发生这种情况是因为我们没有包括 `<title>` 输入 `<head>` 我们的文件。

解决的方法之一是把它纳入我们 `layout.js`毕竟 React 拥有 *entire* DOM 我们和Next合作的时候!

```jsx
function FlashMsgLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Inline title</title>
      </head>
      <body>
        <ToastProvider>
          {children}
          <ToastShelf />
        </ToastProvider>
      </body>
    </html>
  );
}
```

这是一个完全可行的解决方案, 但有一个更常规的方式做到这一点 在下一个: *Metadata API*.

这就是它是如何工作的: 从任何 `layout.js` 或 `page.js` 我们可以导出一个 JS 包含页面元数据信息的对象:

```jsx
export const metadata = {
  title: 'Metadata Title',
};

function FlashMsgLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          {children}
          <ToastShelf />
        </ToastProvider>
      </body>
    </html>
  );
}
```

那个 `metadata` 对象可以包括很多东西:搜索引擎的页面标题,描述和其他元数据,OpenGraph图像,favicons... 也就是说,我大多用它来填充基于文字的标记;作为元数据API的一部分,如果我们把这些图像添加到元数据中,像favicons和OG图像之类的东西就会自动被包含在内. `/app` 目录。

下一页就会发现我们出口了 `metadata` 对象,并使用它自动创建和注入 `<title>` 输入 `<head>` 页:1

我们可以出口 `metadata` 多个文件中的对象 : `metadata` 在一个 `page.js` 将与元数据合并 `layout.js`,允许我们在布局中设置默认值,并覆盖在特定页面中的必要值。

这在多数情况下是可行的, 但偶尔,你会遇到一个需要更多控制的情况。

早些时候,我们建立了世界上最无聊的社交网络. 我觉得如果... `<title>` 具体针对当前概况。 推特上就是这样的!

例如,当我们访问玛丽亚的简介时,我们应该在标题中看到她的名字:

![Screenshot of the social network, showing Maria's profile, with the title “María José Ramirez’s profile”](../../images/08_full_stack_react_18_02_screenshot_of_the_social_network_showing_maria_s_profile_with_the_title_maria_jo.png)

这很棘手,因为精确值将取决于动态段. 我们无法进入Page组件之外!

幸运的是,Next有逃生舱 来应对这个情况 而不是导出静态 `metadata` 对象,我们可以导出动态 `generateMetadata` 函数。

是这样的:

```js
export async function generateMetadata({ params }) {
  const profile = await getProfileInfo(params.profileId);

  return {
    title: `${profile.name}’s profile`,
  };
}
```

当下一页打开时 它会注意到我们已经导出此功能 然后它用它传给我们部分的同样论点来引用这个功能!

我们返回一个元数据对象, 和我们之前出口过的一样。 除了现在,它会根据路线参数进行动态重新计算!

在这样的情况下 `generateMetadata` 函数是一个绝对的生命保护符。

> 视频跳过 。

> 下15次更新
>
> 在接下来的15年中, 段落必须是 `await`-对 这是真实的 `generateMetadata` 函数以及:
>
> ```jsx
> export async function generateMetadata({ params }) {
>   const { userId } = await params;
>
>   const user = await db.getUser(params.userId);
>
>   return {
>     title: `${user.name}’s profile`,
>   };
> }
> ```

您可以更多地了解元数据 API [in the Next docs](https://nextjs.org/docs/app/building-your-application/optimizing/metadata).

> 重复工作吗?
>
> 有了我们最后的解决方案,你可能注意到 我们做同样的工作两次:
>
> ```jsx
> export async function generateMetadata({ params }) {
>   const { profileId } = await params;
>
>   const profile = await getProfileInfo(profileId);
>
>   return {
>     title: `${profile.name}’s profile`,
>   };
> }
>
> async function ProfilePage({ params, searchParams }) {
>   const { profileId } = await params;
>
>   const profile = await getProfileInfo(profileId);
>
>   // ✂️ Content removed for brevity
> }
> ```
>
> 每当有人访问这个页面, 我们最终得到他们的数据 两次不同的!
>
> 为了提高业绩,我们可以利用 React 缓存 API. 我们再多了解一些 [later in this module](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/08-react-cache).
