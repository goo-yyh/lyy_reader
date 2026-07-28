# 编程式路由

如果目标位置可以直接表达在界面中，应使用 `Link`。只有导航依赖已经完成的逻辑，例如保存成功或身份判断时，才需要编程式路由。

## 从客户端组件导航

App Router 的 `useRouter` Hook 来自 `next/navigation`，而且只能在客户端组件运行：

```tsx
'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateProjectForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError(null);

    const response = await fetch('/api/projects', {
      method: 'POST',
      body: new FormData(event.currentTarget),
    });

    if (!response.ok) {
      setError('The project could not be created.');
      return;
    }

    const project = await response.json();
    router.replace(`/projects/${project.id}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Project name
        <input name="name" required />
      </label>
      <button type="submit">Create project</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
```

只有服务器确认成功后才发生导航。`replace` 不会把一次性的创建表单留作后退目标。如果用户应当能返回当前路由，则改用 `push`。

生产表单还应阻止重复提交，并展示等待状态。

## 路由器操作

`useRouter()` 提供：

- `push(href)`：导航并增加一条历史记录。
- `replace(href)`：导航但不增加历史记录。
- `back()` 与 `forward()`：在浏览器历史中移动。
- `refresh()`：为当前路由请求新的服务器结果，并在不丢弃未受影响客户端状态的情况下合并结果。
- `prefetch(href)`：在预期导航之前预热路由。

确实需要保留当前滚动位置时，`push` 与 `replace` 都可以接受 `{ scroll: false }`。

绝不能把不可信 URL 直接传给 `push` 或 `replace`。`javascript:` URL 可以在页面上下文执行。应优先使用已知的应用路径；否则必须解析、验证并把目标限制在允许列表中。

## 在服务器重定向

如果服务器已经知道必须前往另一条路由，应直接使用 `redirect`，不要先渲染客户端组件，再等水合后导航：

```tsx
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

export default async function AccountPage() {
  const session = await getSession();

  if (!session) {
    redirect('/login?next=/account');
  }

  return <h1>Account for {session.user.displayName}</h1>;
}
```

这样会在受保护界面发送之前执行判断。每次可信数据访问与修改仍然必须检查授权；重定向不能替代服务器端授权。

成功执行服务器函数修改后，也可以使用同一个 `redirect`。只有资源永久移动，而且缓存或搜索引擎也应按永久移动处理时，才使用 `permanentRedirect`。

## 读取当前位置

App Router 把位置相关能力分开：

- `usePathname()` 在客户端组件读取当前路径。
- `useSearchParams()` 在客户端组件读取查询参数。
- 页面 `params` 与 `searchParams` 属性在服务器提供访问能力。

不要在 App Router 组件中从 `next/router` 导入 `useRouter`。那个模块属于 Pages Router。

当前 API 见 [`useRouter` 参考](https://nextjs.org/docs/app/api-reference/functions/use-router) 与 [`redirect` 参考](https://nextjs.org/docs/app/api-reference/functions/redirect)。
