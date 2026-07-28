# 为生产环境构建

开发模式优化的是反馈速度：快速刷新、详细诊断和额外检查。生产模式优化的是交付给用户的应用。因此，开发过程没有报错，并不能证明生产构建一定可用。

## 在本地构建和运行

先停止所有正在使用同一个项目 `.next` 目录的进程，然后运行：

```bash
npm run build
npm run start
```

`next build` 会编译服务器和客户端模块、生成路由产物，并执行只在生产构建中出现的验证。`next start` 只运行已有构建；源文件变化后，它不会自动重新构建。

路由汇总会使用如下符号：

```text
Route (app)
┌ ○ /
└ ƒ /products/[id]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

这些符号是当前构建的证据，而不是某个文件名永远不变的属性。数据访问、请求 API、路由配置和安装的 Next.js 版本都可能改变结果。

Next.js 16 在 `next dev` 和 `next build` 中都默认使用 Turbopack。依赖自定义 Webpack 配置的项目，要么迁移配置，要么使用 `--webpack` 明确构建。复制打包器参数之前，应检查所安装版本的文档。

## 验证不止是 `next build`

Next.js 16 移除了 `next lint`，而且 `next build` 不再运行代码检查。生产门禁应明确执行项目中的每一项检查：

```bash
npm ci
npm run lint
npm test
npm run build
```

如果仓库需要独立的类型检查，就添加专用命令。`next typegen` 可以在不执行完整构建的情况下生成路由类型，但它不能代替应用自身的编译器和测试。

使用真实路径测试生产服务器：

- 同时加载预渲染路由和请求时路由。
- 不要只检查直接打开页面，还要通过应用内部导航。
- 测试表单、Route Handler、身份认证和错误状态。
- 确认所有必需的环境变量都存在。
- 检查浏览器和服务器日志。

应当使用浏览器的网络与性能工具测量生产行为。当前 Next.js 构建输出有意移除了旧的 “First Load JS” 数字，因为这些总数对服务器驱动的应用具有误导性。

## 端口

开发服务器和生产服务器都默认使用 3000 端口。如果该端口已被其他进程占用，可以把参数透传给包脚本：

```bash
npm run start -- -p 4004
```

也可以使用 `PORT` 环境变量：

```bash
PORT=4004 npm run start
```

服务器在 Next.js 加载 `.env` 之前就读取 `PORT`，所以应在进程环境或命令中设置它，而不是只写在 `.env` 中。

## 环境变量

机密值只应保留在服务器：

```bash
DATABASE_URL=postgres://...
```

只有带 `NEXT_PUBLIC_` 前缀的变量才会暴露给浏览器代码：

```bash
NEXT_PUBLIC_ANALYTICS_ID=public-value
```

公共变量会在执行 `next build` 时内联。构建完成后再修改它们，不会更新已经生成的客户端 bundle。服务器专用变量可以在服务器代码执行时读取运行时值，具体取决于部署形态。

绝不要把秘密放在 `NEXT_PUBLIC_` 后面，也不要提交包含凭据的 `.env` 文件。可以在 `.env.example` 之类的安全示例文件中记录所需变量名。

## 诊断只在生产出现的失败

采用可重复的顺序：

1. 去掉对开发缓存和热更新行为的假设。
2. 根据锁文件执行干净的依赖安装。
3. 用 `next build` 和 `next start` 复现。
4. 将 Node.js、包管理器和环境变量版本与部署环境进行比较。
5. 先检查第一条构建或运行时错误，而不是只看最终的连锁报错。

[Next.js CLI 参考](https://nextjs.org/docs/app/api-reference/cli/next)列出了当前命令和路由符号，[生产检查清单](https://nextjs.org/docs/app/guides/production-checklist)涵盖应用级验证。
