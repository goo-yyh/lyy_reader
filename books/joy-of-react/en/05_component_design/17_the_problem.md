# The Problem Context Solves

Small examples often contain only a handful of components. Production applications may contain hundreds, and data sometimes has to travel through many layers before reaching the components that use it.

Consider an application with this component tree:

```text
App
├── AccountDropdown
└── DashboardLayout
    └── DashboardPage
        ├── Hero
        └── ModuleList
```

`App` owns the current `user`. Both `AccountDropdown` and `ModuleList` need it. As explained in [Lifting State Up](../02_state/22_lifting_state_up.md), shared state must live above every component that reads it.

Passing `user` to `AccountDropdown` is direct:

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

Getting the same value to `ModuleList` requires several intermediate components to forward a prop they do not use:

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

This is commonly called **prop drilling**. Prop drilling is not inherently wrong: explicit props are easy to trace, and forwarding a value through one or two layers is often the simplest design.

It becomes costly when:

- many intermediate components forward the same value;
- the value is used by several distant descendants;
- moving a consumer requires editing every component along the old and new paths;
- intermediary APIs accumulate props that those components do not actually depend on.

For example, suppose `ModuleList` moves under `Hero`. With prop drilling, the `user` prop has to be removed from one path and added to another. It is easy to leave unnecessary props behind or forget one link in the new chain.

Context provides a scoped alternative:

1. An ancestor **provides** a value for a particular context.
2. Any descendant can **read** the closest value for that same context.
3. Components between them do not need to know about or forward the value.

Conceptually, the tree becomes:

```text
App provides UserContext
├── AccountDropdown reads UserContext
└── DashboardLayout
    └── DashboardPage
        ├── Hero
        └── ModuleList reads UserContext
```

Context only changes how the value is transported. State still needs a clear owner, updates still follow normal React rules, and consumers still re-render when the provided value changes.

## When not to reach for Context

Before adding Context, consider simpler structural options:

- Pass a prop directly when the consumer is nearby.
- Pass JSX as `children` or a named slot so intermediate components do not need the data.
- Move state closer to the components that actually use it.

Use Context when the value is genuinely shared across a subtree and explicit prop wiring has become repetitive or structurally fragile. This keeps Context purposeful instead of turning every local dependency into an invisible global one.
