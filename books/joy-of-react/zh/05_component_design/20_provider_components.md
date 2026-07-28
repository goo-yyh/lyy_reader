# Provider 组件

一个应用通常会有多组互不相关、但都适合放进 Context 的值：

```jsx
import { createContext, useState } from 'react';

export const UserContext = createContext(null);
export const ThemeContext = createContext(null);
export const PlaybackRateContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [playbackRate, setPlaybackRate] = useState(1);

  return (
    <UserContext value={user}>
      <ThemeContext value={theme}>
        <PlaybackRateContext value={playbackRate}>
          <Homepage />
        </PlaybackRateContext>
      </ThemeContext>
    </UserContext>
  );
}
```

你可能会想把它们全部合并：

```jsx
export const AppContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [playbackRate, setPlaybackRate] = useState(1);

  return (
    <AppContext value={{ user, theme, playbackRate }}>
      <Homepage />
    </AppContext>
  );
}
```

在小型示例中，一个大 Context 的代码更短，但它会把无关的关注点耦合起来。任何字段变化都会创建一个全新的整体值，并可能更新那些只关心其他字段的消费者。与此同时，这个 Context 的 API 还会不断膨胀。

更好的做法是按内聚的关注点组织 Context：

- 用户身份、权限和账号操作；
- 主题名称、设计令牌和主题操作；
- 播放速率和播放控制。

拆分 Context 能提高可读性，也能为不同关注点提供各自的更新边界。不过，不要机械地为每个原始值创建一个 Context；应该把会一起变化、并共同组成一个完整 API 的值归为一组。

## 提取 Provider 组件

随着某项功能变复杂，`App` 很容易被它的状态、副作用、数据请求和操作函数淹没。**Provider 组件**可以把这些实现细节移到一个小而清晰的组件边界之后。

下面是一个完整的用户 Provider：

```jsx
// UserProvider.js
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

const UserContext = createContext(null);

export function UserProvider({
  initialUser = null,
  children,
}) {
  const [user, setUser] = useState(initialUser);

  const logOut = useCallback(() => {
    setUser(null);
  }, []);

  const editProfile = useCallback((updates) => {
    setUser((currentUser) => {
      if (currentUser === null) {
        return currentUser;
      }

      return {
        ...currentUser,
        ...updates,
      };
    });
  }, []);

  const value = useMemo(() => {
    return {
      user,
      logOut,
      editProfile,
    };
  }, [user, logOut, editProfile]);

  return (
    <UserContext value={value}>
      {children}
    </UserContext>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error(
      'useUser must be used inside UserProvider'
    );
  }

  return context;
}
```

Provider 负责管理状态和账号操作。在真实应用中，它也可以负责调用查询 Hook、订阅身份验证状态，或者执行持久化副作用。消费者不需要了解这些细节是如何实现的：

```jsx
// AccountDropdown.js
import { useUser } from './UserProvider';

function AccountDropdown() {
  const {
    user,
    logOut,
  } = useUser();

  if (user === null) {
    return <a href="/login">Log in</a>;
  }

  return (
    <div>
      <span>{user.email}</span>
      <button type="button" onClick={logOut}>
        Log out
      </button>
    </div>
  );
}

export default AccountDropdown;
```

`UserContext` 被保留为模块内部实现。对外导出职责明确的 `useUser` Hook，既能给消费者提供稳定的 API，也能在缺少 Provider 时抛出有用的错误。

## 在应用根节点组合 Provider

此时，`App` 描述的是应用结构，而不是各项功能的实现细节：

```jsx
import Homepage from './Homepage';
import {
  UserProvider,
} from './UserProvider';
import {
  ThemeProvider,
} from './ThemeProvider';
import {
  PlaybackRateProvider,
} from './PlaybackRateProvider';

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <PlaybackRateProvider>
          <Homepage />
        </PlaybackRateProvider>
      </ThemeProvider>
    </UserProvider>
  );
}

export default App;
```

Provider 嵌套是正常现象。只有当某个 Provider 需要读取另一个 Context 时，嵌套顺序才有影响。例如，如果 `ThemeProvider` 需要读取用户偏好，`UserProvider` 就必须位于它的上方。

这种模式有三个实际好处：

1. 同一关注点的状态、副作用、操作和 Context 被组织在一起。
2. 消费者依赖小而明确的自定义 Hook，而不是内部连接方式。
3. 应用根节点清楚展示了其子树能够使用的主要能力。

## 选择 Context 边界

Context 并不天然等同于“全局状态”。Provider 可以包裹整个应用、一条路由、一个表单，甚至只包裹一个复合组件。应把它放在能够覆盖所有真实消费者的最低层共同祖先处。

如果一个 Context 同时包含频繁变化的状态和稳定的操作，那么只需要操作的消费者也会在组合值变化时更新。在性能敏感的场景中，把状态和操作拆成两个 Context，往往能形成更有用的订阅边界。先测量再优化；下一节会详细解释 Context 更新如何与记忆化配合。
