# 练习

## 用 Context 替换逐层传递

修改上一节的组件树，让 `ModuleList` 直接从 Context 读取当前用户，不再通过 `DashboardLayout` 和 `DashboardPage` 接收。

### 验收标准

- 在独立模块中创建 `UserContext`，并使用 `null` 作为后备值。
- `App` 提供当前 `user`。
- `ModuleList` 从 Context 读取用户。
- 删除中间布局组件不再使用的 `user` prop。
- `AccountDropdown` 可以继续直接接收 `user`，因为它就是 `App` 的直接子组件。
- 消费者 Hook 在 Provider 之外使用时，应抛出清晰错误。

### 解答

```jsx
// user-context.js
import {
  createContext,
  useContext,
} from 'react';

export const UserContext = createContext(null);

export function useCurrentUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error(
      'useCurrentUser must be used inside UserContext'
    );
  }

  return context.user;
}
```

```jsx
// App.js
import React from 'react';

import AccountDropdown from './AccountDropdown';
import DashboardLayout from './DashboardLayout';
import { UserContext } from './user-context';
import useUser from './use-user';

function App() {
  const user = useUser();

  return (
    <UserContext value={{ user }}>
      <AccountDropdown user={user} />
      <DashboardLayout />
    </UserContext>
  );
}

export default App;
```

```jsx
// ModuleList.js
import React from 'react';

import { useCurrentUser } from './user-context';

function ModuleList() {
  const user = useCurrentUser();

  return (
    <p>
      User email: {user?.email || 'Not provided'}
    </p>
  );
}

export default ModuleList;
```

没有必要因为 Context 已经存在，就强制让 `AccountDropdown` 也改用 Context。直接 prop 能明确表达依赖，而且不需要额外订阅。深层路径中的中间组件并不使用 `user`，Context 在这里才真正消除了机械转发。

Context 值用对象包裹 `user`，因此内部的 `user` 仍可以用 `null` 表示未登录或加载中。外层 Context 的 `null` 后备值则继续用于检测 Provider 缺失。
