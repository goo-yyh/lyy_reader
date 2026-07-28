# 创建、构建与部署

生产环境中的 Next.js 部署由三项彼此独立的工作组成：

1. 用明确的运行时与依赖集合创建项目。
2. 构建并验证不可变的应用产物。
3. 在支持应用所需能力的环境中运行这些产物。

把部署理解为“上传源码”，会掩盖环境变量、缓存、流式传输与运行时能力之间的重要差异。

## 创建可复现项目

Next.js 16 要求 Node.js 20.9 或更高版本。创建应用，并提交锁文件：

```bash
npx create-next-app@latest field-notes --yes
cd field-notes
node --version
npm --version
```

应在仓库或部署配置中固定 Node.js 主版本。CI 使用 `npm ci`，严格安装 `package-lock.json` 记录的版本。

`tsconfig.json` 默认生成的 `@/*` 别名，可以让导入不再依赖目录深度：

```tsx
import { getProfile } from '@/lib/profiles';
import ProfileCard from '@/components/ProfileCard';
```

别名可以改善导航，却不会创建服务器边界。服务器模块仍应使用清晰目录组织，并在适当位置使用 `server-only` 保护。

## 环境变量

本地值放在 `.env.local`，生产值配置在部署环境：

```dotenv
DATABASE_URL=postgresql://user:password@db:5432/app
NEXT_PUBLIC_ANALYTICS_ID=public-site-id
```

不带 `NEXT_PUBLIC_` 的变量按约定只在服务器使用。带有该前缀的变量会打包进浏览器 JavaScript，因此属于公开信息。

`NEXT_PUBLIC_` 值通常会在构建时内联。把同一份构建产物提升到另一个环境，并不会替换这些已经内联的值。如果某个值必须在构建后随运行环境变化，应通过运行时服务器端点或服务器渲染配置提供。

绝不能把密钥放进公开变量，把整个环境对象传给客户端组件，或提交真实凭据。

## 验证并构建

一套有效的生产门禁如下：

```bash
npm ci
npx eslint .
npx tsc --noEmit
npm run build
```

Next.js 16 的 `next build` 不再运行代码检查，因此检查必须作为独立步骤保留。构建会编译路由、检查受支持的 TypeScript 路径、优化资源，并报告哪些路由是预渲染或动态渲染。

不要只根据退出码判断成功，还要检查警告。意外的动态路由、过大的客户端包、缺失的 Suspense 边界或元数据错误，都可能暴露架构问题。

在本地测试构建后的应用：

```bash
npm run start
```

开发模式不能代替生产模拟。应针对生产构建验证直接访问、导航、修改、错误状态、静态资源、元数据、缓存行为与流式传输。

## Node.js 服务器部署

依次执行 `next build` 与 `next start`，会运行一个支持标准 Next.js 能力的 Node.js 服务器，包括服务器组件、路由处理器、流式传输、重新验证与服务器函数。

生产服务还应提供：

- 位于 Node 进程之前的 TLS 终止与反向代理。
- 健康检查与优雅重启。
- 持久日志、指标与错误报告。
- 正确转发主机和协议请求头。
- 多实例提供流量时的共享缓存或协调失效。
- 不会缓冲流式响应的代理设置。

应用服务器应视为无状态。不要依赖可写本地文件保存持久用户数据；容器与实例可能独立重启或扩缩容。

## 独立输出

如果需要较小的容器产物，可以启用独立输出：

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
};

export default nextConfig;
```

构建会创建 `.next/standalone`，其中包含最小服务器与追踪到的运行时依赖。部署还必须把 `public` 与 `.next/static` 放到预期位置。使用 `node .next/standalone/server.js` 启动生成的服务器。

如果依赖包含原生二进制文件，构建产物使用的操作系统与 CPU 架构必须和运行环境一致。

## 静态导出

如果应用不需要任何请求时服务器能力，可以导出静态文件：

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
};

export default nextConfig;
```

`npm run build` 会把站点写入 `out`，任何静态主机都可以提供这些文件。

静态导出无法支持需要 Next.js 服务器的能力，包括：

- 依赖请求的 Cookie 或请求头。
- 服务器函数与请求时修改。
- 没有 `generateStaticParams` 的动态路由。
- ISR 与按需重新验证。
- 重写、重定向、Proxy 或依赖请求的路由处理器。
- 默认的服务器图片优化器。

应根据应用需求选择静态导出，而不只是因为静态托管看起来简单。

## 托管平台与容器

托管式 Next.js 平台可以提供构建、预览环境、缓存与运行时集成。容器或自托管服务器则提供更多基础设施控制。无论选择哪一种，都必须理解数据、缓存项与密钥实际存在哪里。

选择目标前，应验证是否支持：

- 所需 Node.js 版本与原生依赖。
- 流式响应与最长请求时间。
- 跨实例持久缓存与标签缓存。
- 定时工作与后台操作。
- 区域数据访问与数据库连接限制。
- 同时考虑数据库结构兼容性的回滚。

预览部署应尽量使用隔离凭据与非生产数据。

## 发布检查清单

让流量进入某次构建之前：

1. 运行代码检查、类型检查、测试与 `next build`。
2. 先应用向后兼容的数据库迁移，再部署依赖它的代码。
3. 确认仅限服务器与公开环境变量。
4. 测试身份验证、授权、表单与失败路径。
5. 检查标题、规范 URL、爬虫规则与社交图片。
6. 在缓慢网络下测试直接访问与导航。
7. 验证缓存失效与多实例行为。
8. 确认健康检查、日志、告警与回滚步骤。

只有运行中的系统通过检查，部署才算完成，而不是产物上传结束就算完成。

进一步阅读官方的 [部署平台指南](https://nextjs.org/docs/app/guides/deploying-to-platforms)、[自托管指南](https://nextjs.org/docs/app/guides/self-hosting) 与 [静态导出指南](https://nextjs.org/docs/app/guides/static-exports)。
