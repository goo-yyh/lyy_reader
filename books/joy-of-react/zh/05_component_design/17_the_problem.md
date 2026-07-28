# Context 解决的问题

小型示例通常只有几个组件，生产应用却可能包含数百个组件。有些数据需要穿过很多层，才能抵达真正使用它的组件。

假设应用具有下面的组件树：

```text
App
├── AccountDropdown
└── DashboardLayout
    └── DashboardPage
        ├── Hero
        └── ModuleList
```

`App` 持有当前 `user`。`AccountDropdown` 和 `ModuleList` 都需要这份数据。正如[状态提升](../02_state/22_lifting_state_up.md)一节所述，共享 state 必须位于所有消费者的共同祖先中。

把 `user` 交给 `AccountDropdown` 很直接：

```jsx
function App() {
  const user = useUser();

  return (
    <>
      <AccountDropdown user={user} />
      <DashboardLayout user={user} />
    </>
  );
}
```

要把同一个值送到 `ModuleList`，则需要多个中间组件转发自己并不使用的 prop：

```jsx
function DashboardLayout({ user }) {
  return <DashboardPage user={user} />;
}

function DashboardPage({ user }) {
  return (
    <>
      <Hero />
      <ModuleList user={user} />
    </>
  );
}
```

这种现象通常称为 **prop drilling（prop 逐层传递）**。它本身并没有错：显式 prop 很容易追踪，而把值转发一两层往往就是最简单的设计。

当出现下面这些情况时，逐层传递的成本才会明显增加：

- 很多中间组件都在转发同一个值；
- 多个相距很远的后代需要这份数据；
- 移动消费者时，必须修改新旧路径上的所有组件；
- 中间组件积累了很多自己并不真正依赖的 prop。

例如，如果 `ModuleList` 被移到 `Hero` 内部，就要从旧路径删除 `user`，再沿新路径逐层添加。这个过程很容易遗留无用 prop，或漏掉新链路中的某一层。

Context 提供了一种有作用域的替代方式：

1. 祖先为某个 Context **提供**值。
2. 任意后代都能**读取**同一个 Context 的最近值。
3. 它们之间的组件无需知道或转发这份数据。

从概念上看，组件树变成：

```text
App provides UserContext
├── AccountDropdown reads UserContext
└── DashboardLayout
    └── DashboardPage
        ├── Hero
        └── ModuleList reads UserContext
```

Context 只改变值的传输方式。state 仍然需要明确的所有者，更新仍遵循普通 React 规则；提供的值变化时，消费者依然会重新渲染。

## 什么时候不该使用 Context

添加 Context 前，先考虑更简单的结构方案：

- 消费者距离很近时，直接传 prop。
- 通过 `children` 或命名插槽传入 JSX，让中间组件不必接触数据。
- 把 state 下沉到真正使用它的组件附近。

当某个值确实由一棵子树共享，而且显式 prop 接线已经变得重复或难以随结构调整时，再使用 Context。这样可以让 Context 保持明确用途，避免把每个局部依赖都变成看不见的“全局”数据。
