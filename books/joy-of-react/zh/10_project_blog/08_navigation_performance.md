# 导航性能

Source: https://courses.joshwcomeau.com/joy-of-react/project-blog/05-navigation-perf

一些学生注意到一些关于我们博客表现的好奇: *initial* 荷载很快,但是 *following links* 感觉有点迟钝:

在上一节课中,我们谈到了这一进程是如何运作的。 当用户点击阅读我们主页的博客文章时,客户端向服务器提出请求,以获取该页面的内容. 服务器会制作我们的页面组件,并发送一块 JS 那个 React 用于重交. 这个 JS 包含所有 MDX 内容用于请求的博客文章 。

完成这项工作不需要用很长时间;正如我们看到的那样,只需要几毫秒就够了! 所以,当我们在当地的机器上运行生产时, 一切感觉都非常迅速, 即使我们网络的速度减速。

但是,当我们部署到像Vercel或Netlify这样的服务提供商时,事情会变得明显缓慢. 我相信这个问题与 *cold starts*.

Vercel/Netlify等供应商使用“无服务”架构。 如果还没有人访问过我们的网站几分钟,它必须初始化我们的功能,这个设置过程需要一段时间. 这对交通繁忙的热门网站来说并不是个问题, 但对于一些较小的项目来说却非常引人注目。

**Fortunately, Discord user Olly found a solution.** 在用户第一次访问页面时,我们可以告诉Next到所有这些MDX内容的预选.

我们用新的道具 `<Link>` 元素 :

```jsx
import React from 'react';
import Link from 'next/link';

function BlogSummaryCard({
  slug,
  title,
}) {
  const href = `/${slug}`;

  return (
    <Card className={styles.wrapper}>
      <Link
        prefetch={true}
        href={href}
        className={styles.title}
      >
        {title}
      </Link>
      {/* Other content trimmed out */}
    </Card>
  );
}
```

那个 `prefetch` prop指示下一步先发制人地获取此链接的内容,然后缓存它. 当用户点击链接时,工作已经完成,过渡即时:

## 权衡

你可能会在想: 考虑到这个 `prefetch` 道具让经验好得多,为什么这不是默认值?

事实上,它 *used* 为默认值。 当我录下这个博客的解决方案时 `prefetch` 设定为 `true` 默认, 事情感觉更快!

但是生活中没有任何东西是自由的,确实有一些权衡需要考虑. 让我们谈谈他们。

### 脚本页面

具有前置功能的核心假设之一是用户会迅速跟随前置功能链接之一. 但如果他们需要时间呢?

假设有人访问我们的主页, 然后他们交换标签。 他们可能不会回来 几个小时,或几天,或 *weeks.* 到那时,我们可能已经公布了我们博客帖子的重大修改,但当用户点击一个链接到帖子时,Next会使用 Stale 缓存值,他们会看到最初加载页面时下载的内容.

**To address this issue, Next added a time limit to cached pages.** 具体时限取决于所使用的预选策略:

- 默认值,
  
  无效
  
  ,只保存缓存30秒。
- 真实
  
  保存缓存5分钟。
- 虚假
  
  没有什么预言。

因此,如果你正在构建一些新鲜数据非常重要的软件(比如让用户查看股票价格的应用程序),你将会希望明确禁用预置,以确保数据100%更新.

### 成本考虑

我们所研究的博客只有4个单独的博客文章. 如果我们有100篇文章 在主页上列出?

与 `prefetch={true}`,浏览器将针对100块的 JavaScript。这可以消耗很多带宽,用于有限网络连接的用户。

也可以花钱 *us* 更多的钱。 提供商如Vercel充电部分基于执行无服务器功能花费的时间. 需要运行100个不同的无服务器功能。

默认的前置行为会获取此路由的" shell" , 所以无论有多少博客帖子, 它只需要提出1个请求; 每个博客帖子毕竟都使用相同的布局/ 加载状态 !

**And so, we can pick the pre-fetching value strategically.** 例如,我们可以检查 [prefers-reduced-data media query](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-data) 看看用户是否更关心数据效率而不是速度。 或者,我们可以选择哪些博客贴文来预挑(比如名单的前5位),如果我们担心自己的主办费用.

我个人打算使用 `prefetch={true}` 作为我的默认策略,因为它提供了最好的用户体验, 但我会注意它,以确保我不是预选 *too* 非常喜欢 把这当成工具带里的另一个工具 用来调整经验的杠杆
