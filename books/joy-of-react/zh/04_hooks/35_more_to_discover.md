# 继续探索

本章介绍了 `useId`、`useRef`、`useEffect`、记忆化 Hook 和自定义 Hook。其余官方 API 更适合按“解决什么问题”来学习，而不是当成一张需要背诵的清单。

## 按职责选择 Hook

- `useContext` 读取最近匹配 Provider 提供的数据。
- `useReducer` 在状态包含多个相关分支时集中描述转换规则。
- `useTransition` 与 `useDeferredValue` 标记非紧急渲染工作，让紧急输入保持响应。
- `useActionState` 与 `useOptimistic` 协调异步变更和临时反馈。
- `useSyncExternalStore` 安全订阅由 React 外部拥有的 store。
- `useEffectEvent` 把非响应式事件逻辑从 Effect 中分离出来，同时仍能读取最新 props 与 state。
- `useInsertionEffect` 主要服务于必须在布局 Effect 前插入样式的 CSS-in-JS 库作者。

应从需求出发。如果没有对应的生命周期、状态、订阅或调度问题，额外加入 Hook 往往只会让组件更难推理。

## 自定义 Hook 共享逻辑，不共享状态

自定义 Hook 会把一段感知 React 生命周期的流程封装成聚焦的接口。两个组件调用同一个自定义 Hook 时，通常会获得彼此独立的 state 与 Effect；复用的是实现逻辑，而不是同一个共享实例。共享数据仍然需要外部 store、共同 Provider 或共同所有者。

一个可靠的自定义 Hook 通常具备这些特征：

- 名称以 `use` 开头；
- 只在顶层无条件调用 Hook；
- 通过参数接收控制行为的值；
- 只返回最小且有用的契约；
- 对称地管理建立与清理；
- 说明浏览器、服务端渲染和并发方面的假设。

## 自建还是采用现有方案

规模小、与产品强相关的行为，通常适合写成本地 Hook。数据缓存、复杂手势识别或外部 store 同步等横切基础设施，则可能更适合成熟库或框架原语。

引入 Hook 库前应检查：

1. 平台或 React 是否已经提供相应原语；
2. 包是否仍在维护，并兼容项目安装的 React 版本；
3. 是否正确处理清理、Strict Mode、服务端渲染和 hydration；
4. bundle 与依赖成本是否与收益匹配；
5. 应用能否围绕公开边界测试其行为。

为了学习而实现一个小版本很有价值，但生产代码应根据正确性和维护成本选择，而不是只看它来自本地还是第三方包。
