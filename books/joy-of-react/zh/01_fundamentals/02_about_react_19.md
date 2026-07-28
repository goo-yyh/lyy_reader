# 关于 React 19

React 19 于 2024 年 12 月成为稳定版本。它保留了组件、prop、state、事件和声明式渲染等核心模型，同时加入了组织异步变更的新 API，并改善了若干常用组件模式。

## Actions 与表单变更

**Action** 是在 Transition 中运行、用于执行异步数据变更的函数。React 会把 pending 状态与变更完成后的界面更新协调起来。React DOM 还允许通过 `action` 或 `formAction` 向 `<form>` 传入函数。

相关 API 分别承担常见职责：

- `useActionState` 保存 Action 最近一次返回结果，并暴露 pending 状态。
- `useFormStatus` 让后代提交控件读取父表单的状态。
- `useOptimistic` 在变更进行期间先展示临时结果，随后再与权威数据协调。

Actions 用来组织提交与数据变更，并不会取代所有输入状态。界面需要响应每次编辑、边输入边校验、格式化值或在客户端协调多个字段时，应使用受控输入；如果只关心最终提交值，使用 `FormData` 的非受控字段可能更简单。

## 使用 `use` 读取资源

`use` API 可以读取 Context；在支持 Suspense 的架构中，它也能读取 Promise。与 Hook 不同，`use` 可以在渲染期间有条件地调用，但仍然只能出现在组件或 Hook 内。客户端组件不应在渲染时新建未缓存的 Promise，而应从能够协调缓存与 Suspense 的框架或库获取它。

## 组件 API 改进

React 19 还调整了多种组件写法：

- 函数组件可以把 `ref` 作为 prop 接收，新代码不再总是需要 `forwardRef`。
- Context 对象可以直接作为 Provider：`<ThemeContext value={theme}>`。
- callback ref 可以返回清理函数。
- `useDeferredValue` 可以接收初始值。
- React DOM 增加了文档元数据、资源预加载、更清晰的 hydration 错误信息，以及更完整的 Custom Element 互操作支持。

这些能力简化了特定边界，但不会改变两个基本约束：组件渲染必须保持纯粹，状态更新必须按不可变数据处理。

## Server Components 与框架

Server Components 在浏览器之外执行，可以发送渲染后的组件载荷，而不把自身实现代码交付给客户端。传输协议和打包器集成由框架提供；普通的纯客户端应用无法通过调用某个 React DOM API 直接启用它。框架的发布节奏、路由和缓存约定与 React 相互独立，因此代码应以项目实际安装版本的文档为准。

迁移项目时，应先阅读官方 [React 19 发布说明](https://react.dev/blog/2024/12/05/react-19)和[升级指南](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)，再重点验证 hydration、表单、ref 和第三方库。
