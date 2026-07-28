# 动态片段

动态片段让一套路由结构可以渲染多个资源。无需为每份资料创建独立文件，只要使用带方括号的文件夹，把 URL 的一部分捕获为数据。

要处理 `/profiles/ada`，使用下面的路由：

![profileId 动态片段目录](../../images/08_full_stack_react_16_01_profile_id_directory.png)

```text
src/app/
└── profiles/
    └── [profileId]/
        └── page.tsx
```

方括号中的名称会成为参数键。

## 等待路由参数

在当前 Next.js App Router 页面 API 中，`params` 与 `searchParams` 都是 Promise：

```tsx
import { notFound } from 'next/navigation';
import { getProfile } from '@/lib/profiles';

type Props = {
  params: Promise<{ profileId: string }>;
  searchParams: Promise<{
    campaign?: string | string[];
  }>;
};

export default async function ProfilePage({
  params,
  searchParams,
}: Props) {
  const { profileId } = await params;
  const query = await searchParams;

  if (!/^[a-z0-9-]+$/i.test(profileId)) {
    notFound();
  }

  const profile = await getProfile(profileId);

  if (!profile) {
    notFound();
  }

  const campaign = Array.isArray(query.campaign)
    ? query.campaign[0]
    : query.campaign;

  return (
    <main>
      <h1>{profile.displayName}</h1>
      {campaign && <p>Campaign: {campaign}</p>}
    </main>
  );
}
```

访问 `/profiles/ada?campaign=summer` 时会得到：

- `profileId`：`"ada"`
- `campaign`：`"summer"`

路径参数标识路由片段。查询参数表示可选查询数据，而且同一个键可以出现多次，因此值可能是字符串或数组。

Next.js 15 为迁移临时允许过部分同步访问。当前代码应等待这些 API，不要把过渡行为当作设计模式。

## 多个动态片段

动态文件夹可以嵌套：

![资料与心情的两个动态片段](../../images/08_full_stack_react_16_02_directory_with_mood.png)

```text
src/app/profiles/[profileId]/[mood]/page.tsx
```

对于 `/profiles/ada/focused`，参数类型如下：

```ts
type Params = Promise<{
  profileId: string;
  mood: string;
}>;
```

应使用稳定且适合 URL 的标识符。如果显示名称可以变化，永久 ID 或不可变 Slug 通常更适合作为路由键。

## 全捕获片段

不同的方括号形式决定捕获多少路径片段：

- `[slug]` 正好捕获一个片段，结果是字符串。
- `[...slug]` 捕获一个或多个片段，结果是字符串数组。
- `[[...slug]]` 捕获零个或多个片段；没有片段时，值为 `undefined`。

例如，`app/docs/[...parts]/page.tsx` 会把 `/docs/react/rendering` 映射为 `{ parts: ['react', 'rendering'] }`。

全捕获路由适合层级文档，但再宽松的路由也需要验证，并提供清晰的不存在状态。

## 预渲染已知值

`generateStaticParams` 可以枚举能够预渲染的值：

```tsx
export async function generateStaticParams() {
  const profiles = await listPublicProfiles();

  return profiles.map((profile) => ({
    profileId: profile.id,
  }));
}
```

返回对象的键名必须与动态文件夹一致。页面仍然需要等待 `params`。

如果启用了 Next.js 16 可选的 Cache Components 模型，没有由 `generateStaticParams` 提供的运行时参数属于请求时工作，必须配合合适的 Suspense 边界。没有启用该选项时，应遵循项目的默认渲染与缓存模型。

## 在客户端组件读取参数

只有客户端交互确实需要当前动态值时，才使用 `useParams`：

```tsx
'use client';

import { useParams } from 'next/navigation';

export default function ProfileControls() {
  const { profileId } = useParams<{ profileId: string }>();

  return <button type="button">Follow {profileId}</button>;
}
```

数据获取应优先使用页面的服务器 `params` 属性。这样无需等待水合，也能让可信数据访问远离客户端。

## 把参数视为不可信输入

路由参数来自 URL。必须验证语法，确认当前用户有权访问对应资源，使用参数化数据库查询，并为不存在的公开资源返回 `notFound()`。标识符有效，并不代表当前用户有权读取它。

当前基于 Promise 的 API 与全捕获行为见 [动态片段](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)。
