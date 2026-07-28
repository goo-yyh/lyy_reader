# Context 语法

假设应用把 `favouriteColor` 保存在 state 中，并希望深层组件都能使用它。

整个过程分为两步：**提供**值和**读取**值。

## 第一步：创建并提供 Context

Context 应在组件函数外创建，通常放在独立模块中：

```jsx
// favourite-color-context.js
import { createContext } from 'react';

export const FavouriteColorContext = createContext(null);
```

`createContext` 的参数是静态后备值，只有读取位置上方不存在匹配的 Provider 时才会使用。如果没有合理的后备值，就传入 `null`，再在自定义 Hook 或消费者中进行校验。

在 React 19 中，Context 对象本身就可以作为 Provider：

```jsx
// App.js
import { useState } from 'react';

import Home from './Home';
import { FavouriteColorContext } from './favourite-color-context';

function App() {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  return (
    <FavouriteColorContext value={favouriteColor}>
      <Home />
    </FavouriteColorContext>
  );
}

export default App;
```

现在，`<FavouriteColorContext>` 的所有后代都能读取它的 `value`。如果同一个 Context 存在嵌套 Provider，消费者会读取离自己最近的那一个。

> React 18 兼容写法
>
> React 19 之前，需要使用 Context 的 `.Provider` 属性：
>
> ```jsx
> <FavouriteColorContext.Provider value={favouriteColor}>
>   <Home />
> </FavouriteColorContext.Provider>
> ```
>
> 这种形式在 React 19 中仍然有效，但新的 React 19 代码可以使用更短的 `<FavouriteColorContext>`。

## 第二步：读取值

使用 `useContext` 读取并订阅 Context：

```jsx
import { useContext } from 'react';

import { FavouriteColorContext } from './favourite-color-context';

function Sidebar() {
  const favouriteColor = useContext(FavouriteColorContext);

  return (
    <aside style={{ backgroundColor: favouriteColor }}>
      Sidebar
    </aside>
  );
}
```

`useContext` 返回最近的匹配 Provider 当前提供的值。这个值变化时，React 会安排读取该 Context 的组件重新渲染。

React 19 还允许使用 `use` API 读取 Context：

```jsx
import { use } from 'react';

function Sidebar() {
  const favouriteColor = use(FavouriteColorContext);
}
```

与 `useContext` 等 Hook 不同，`use` 可以写在条件分支中，也可以出现在提前返回之后。如果组件总是在顶层读取 Context，`useContext` 仍然是最直接的选择。详见官方 [`use` 参考](https://react.dev/reference/react/use)。

## 通过 Context 更新值

Context 自己并不持有 state，它只是传递 Provider 收到的 `value`。如果要让后代更新数据，应把 state 保存在祖先中，并同时提供 state 和更新函数：

```jsx
// App.js
import { useState } from 'react';

import Home from './Home';
import { FavouriteColorContext } from './favourite-color-context';

function App() {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  const value = {
    favouriteColor,
    setFavouriteColor,
  };

  return (
    <FavouriteColorContext value={value}>
      <Home />
    </FavouriteColorContext>
  );
}

export default App;
```

后代可以读取这两个字段：

```jsx
import { useContext } from 'react';

import { FavouriteColorContext } from './favourite-color-context';

function ColorPicker() {
  const context = useContext(FavouriteColorContext);

  if (context === null) {
    throw new Error(
      'ColorPicker must be rendered inside FavouriteColorContext'
    );
  }

  const {
    favouriteColor,
    setFavouriteColor,
  } = context;

  return (
    <input
      aria-label="Favourite color"
      type="color"
      value={favouriteColor}
      onChange={(event) => {
        setFavouriteColor(event.target.value);
      }}
    />
  );
}
```

基本流程可以概括为：

1. 使用 `createContext(defaultValue)` 创建 Context。
2. 在所有消费者上方渲染 Provider，并传入 `value`。
3. 使用 `useContext` 读取；需要条件读取时，也可以使用 React 19 的 `use`。
4. 把变化的数据保存在 state 中；Context 只负责分发当前 state 和操作函数。

## 何时使用 Context

当某个值需要覆盖一棵有实际意义的子树时，Context 很合适，例如：

- 当前用户或权限；
- 主题、语言区域或文字方向；
- 复合组件共享的状态；
- 路由库或表单库管理的状态。

局部且明确的关系应优先使用 prop。只把 prop 穿过一个组件并不构成问题。只有当反复转发模糊了组件职责，或让结构调整付出不必要成本时，才考虑 Context。

也要避免创建一个包罗万象的“万能 Context”。Context 更新会抵达所有读取它的组件。应把互不相关的关注点分开，让依赖和更新边界保持清晰。
