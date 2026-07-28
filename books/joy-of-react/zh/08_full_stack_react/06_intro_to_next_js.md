# Next.js 简介

Next.js 是一个全栈 React 框架。它把 React 与文件系统路由、服务器执行、打包、流式渲染、缓存控制和生产部署约定组合在一起。

本章以 **Next.js 16 与 App Router** 为基线。App Router 围绕服务器组件、Suspense 和服务器函数构建。

## 框架协调哪些部分

Next.js 应用可以包含：

- 在浏览器之外读取数据并生成界面的服务器组件。
- 保存状态并响应浏览器事件的客户端组件。
- 暴露 HTTP 端点的路由处理器。
- 让客户端交互调用可信服务器工作的服务器函数。
- 静态资源、元数据、优化后的图片与字体。
- 预渲染、动态渲染、缓存以及流式发送的路由片段。

这些能力共用同一棵路由树。文件夹标识 URL 片段，特殊文件定义该片段如何渲染、加载、处理错误和展示缺失状态。

常见的 App Router 文件包括：

- `page.tsx`：让一条路由可以公开访问。
- `layout.tsx`：为后代路由提供共享界面。
- `loading.tsx`：片段流式加载时提供 Suspense 后备界面。
- `error.tsx`：提供客户端错误边界。
- `not-found.tsx`：渲染资源不存在的状态。
- `route.ts`：处理 HTTP 请求，但不渲染页面。

放在 `app` 文件夹里的普通文件不会自动公开。只有片段包含 `page` 或 `route` 文件时，它才可以访问。

## App Router 与 Pages Router

Next.js 仍支持两套路由系统：

- **App Router** 使用 `app` 目录与现代 React 服务器能力。
- **Pages Router** 使用 `pages` 目录，以及 `getServerSideProps` 等 API。

Pages Router 仍受支持，因此它的 API 不能简单地称为“错误”。它们属于另一套路由系统，不应混入 App Router 路由。阅读示例时，应先识别它使用哪套路由，再复制代码。

本章统一遵循以下约定：

- 从 `next/navigation` 导入 App Router 导航 Hook。
- 在当前页面 API 中，把 `params` 与 `searchParams` 视为 Promise。
- 页面与布局默认是服务器组件，除非显式声明客户端边界。
- 采用旧版本的缓存建议之前，先对照当前文档。

## Next.js 不会替你决定什么

框架提供能力，却不会替应用完成架构决策。你仍需要判断：

- 哪些数据可以安全发送到浏览器。
- 在哪里强制执行身份验证与授权。
- 哪些工作可以缓存，又如何失效。
- 哪些交互值得创建客户端组件。
- 错误、缓慢数据与空状态应当怎样展示。
- 选择的部署方式是否支持全部运行时能力。

[App Router 文档](https://nextjs.org/docs/app) 是最权威的起点。[项目结构参考](https://nextjs.org/docs/app/getting-started/project-structure) 列出了当前全部文件约定。
