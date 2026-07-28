# 创建新项目

Next.js 的官方项目生成器是 `create-next-app`。它会创建目录结构、安装依赖，并按照所选的 Next.js 版本添加脚本。

创建项目之前，先确认准备安装的版本有哪些要求。例如，Next.js 16 要求 Node.js 20.9 或更高版本。这些要求会变化，因此应以[安装指南](https://nextjs.org/docs/app/getting-started/installation)和项目的 `package.json` 为准。

## 创建应用

选择一种包管理器，并保留它的锁文件：

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

若要采用当前默认选项并跳过交互式问答：

```bash
npx create-next-app@latest my-app --yes
```

本章使用的 Next.js 16 CLI 默认启用 TypeScript、ESLint、Tailwind CSS、App Router、Turbopack 和 `@/*` 导入别名。默认值与交互问题都属于特定版本的行为，因此应检查实际生成的文件，不要假设其他版本使用同一模板。

交互式生成器可能询问：

- 是否使用 TypeScript。
- 使用哪一种代码检查工具。
- 是否启用 React Compiler。
- 是否使用 Tailwind CSS。
- 是否创建 `src/` 目录。
- 是否使用 App Router。
- 是否自定义导入别名。

这些选择都可以在之后修改。应根据团队和代码库选择，而不是照搬一套所谓通用配置。

## 理解生成的项目

一个典型的 App Router 项目包含：

```text
my-app/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── package-lock.json
```

如果启用了 `src/` 选项，`app/` 会位于 `src/app/`。

常见的重要包脚本如下：

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

- `dev` 启动开发服务器。
- `build` 创建优化后的生产构建。
- `start` 运行已经生成的构建，它本身不会构建项目。
- `lint` 运行项目配置的代码检查工具。在 Next.js 16 中，`next lint` 已经移除，`next build` 也不会替你执行代码检查。

## 记录真实版本

`latest` 表示“运行命令时的最新版本”，而不是永久不变的行为契约。在采用与版本有关的做法之前，先检查实际安装了什么：

```bash
npx next --version
npm ls next react react-dom
node --version
```

应当一起提交包清单和锁文件。这样，持续集成环境中的干净安装才能复现相同的依赖关系：

```bash
npm ci
```

升级时要有意识地处理迁移，不要在现有项目上重新运行生成器。先阅读[升级指南](https://nextjs.org/docs/app/getting-started/upgrading)，检查破坏性变更，更新依赖，再运行完整验证。

## 第一次验证

添加功能之前：

1. 启动开发服务器并打开首页。
2. 运行项目配置的代码检查和测试。
3. 创建生产构建。
4. 在本地启动该构建，并测试重要路由。

这个小基线能让之后的失败更容易定位：究竟来自应用改动，还是最初的环境。
