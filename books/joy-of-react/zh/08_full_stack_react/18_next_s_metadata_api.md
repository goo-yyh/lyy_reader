# Next.js 元数据 API

元数据为路由提供有意义的浏览器标题、搜索描述、规范 URL 与社交分享信息。App Router 会从路由树解析元数据，并生成对应的文档元素。

![缺少有效标题的浏览器标签页](../../images/08_full_stack_react_18_01_screenshot_of_the_previous_exercise_showing_a_chrome_window_with_a_nameless_tab.png)

应使用元数据 API，而不是手动编写路由的 `<head>`。它能够处理继承、去重、流式发送与基于文件的资源。

## 静态元数据

布局或页面服务器组件可以导出带类型的 `metadata` 对象：

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://notes.example.com'),
  title: {
    default: 'Field Notes',
    template: '%s | Field Notes',
  },
  description: 'Testable explanations of web concepts.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Field Notes',
    description: 'Testable explanations of web concepts.',
    images: ['/opengraph-image.png'],
  },
};
```

全站默认值应放在根布局中。子页面可以导出 `title: 'Hydration'`，最近的父级模板会生成 `Hydration | Field Notes`。

标题模板只应用于后代片段，不会应用于同一片段声明的标题，而且必须包含 `default`。

## 动态元数据

元数据依赖路由参数或数据时，使用 `generateMetadata`：

![带有资源专属浏览器标题的资料页面](../../images/08_full_stack_react_18_02_screenshot_of_the_social_network_showing_maria_s_profile_with_the_title_maria_jo.png)

```tsx
import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';

type Props = {
  params: Promise<{ profileId: string }>;
};

const getProfile = cache(async (profileId: string) => {
  return db.profile.findUnique({
    where: { id: profileId },
    select: {
      id: true,
      displayName: true,
      biography: true,
    },
  });
});

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  if (!profile) {
    notFound();
  }

  return {
    title: profile.displayName,
    description: profile.biography,
    alternates: {
      canonical: `/profiles/${profile.id}`,
    },
  };
}

export default async function ProfilePage({ params }: Props) {
  const { profileId } = await params;
  const profile = await getProfile(profileId);

  if (!profile) {
    notFound();
  }

  return <h1>{profile.displayName}</h1>;
}
```

当前路由参数是 Promise，页面与 `generateMetadata` 都必须等待它。

React 的 `cache` 包装器会在一次服务器渲染工作中去重这项非 `fetch` 数据读取。它是请求记忆化，不是持久的新鲜度策略。Next.js 会在渲染期间自动记忆化完全相同的 `fetch` 请求；持久缓存仍需要显式缓存选项。

同一个路由片段只能使用 `metadata` 或 `generateMetadata` 其中一种，不能同时导出二者。

## 继承与合并

元数据从根布局开始，逐层解析到最终页面。对象采用**浅合并**。如果子级定义了 `openGraph`，它会替换父级的整个 `openGraph` 对象，而不是逐个合并嵌套字段。

如果子级需要保留父级图片，可以接收用于解析父元数据的 `parent` 参数，再显式加入所需值。它属于应用逻辑，并不会自动深合并。

基于文件的元数据优先级高于对象或函数元数据。

## 文件约定

把受支持的文件放进路由片段，可以自动创建元数据与公开资源：

- `favicon.ico`、`icon.png` 或动态生成的 `icon.tsx`
- `apple-icon.png`
- `opengraph-image.png` 或动态生成的 `opengraph-image.tsx`
- `twitter-image.png`
- `robots.txt` 或 `robots.ts`
- `sitemap.xml` 或 `sitemap.ts`

路由树中更深层的文件只应用于对应子树，并覆盖较不具体的文件。

## 流式发送与爬虫

动态渲染页面可能在初始界面之后流式发送元数据。只能处理有限 HTML 的爬虫会收到阻塞式元数据，因此标签仍位于文档头部。预渲染路由则会在预渲染期间完成元数据解析。

不要在 `generateMetadata` 执行缓慢且无关的工作。它应当根据页面使用的同一个规范资源推导准确元数据。

## 元数据不是访问控制

返回的标题、描述、URL 与图片全部属于公开响应数据。不要包含私密资料字段、不应公开的内部标识符，或未经处理的用户内容。

应测试最终 HTML、规范 URL、社交图片、不存在路由与生产主机。`metadataBase` 必须与对应环境的公开来源一致。

进一步阅读 [元数据与 OG 图片指南](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) 与 [`generateMetadata` 参考](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)。
