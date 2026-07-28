# 供应商组件

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.04-provider-component

视频摘要

假设我们有三个不同的状态 我们要通过上下文。 我们设置它与三个不同的上下文提供者一样:

```jsx
export const UserContext = React.createContext();
export const ThemeContext = React.createContext();
export const PlaybackRateContext = React.createContext();

function App() {
  const [user, setUser] = React.useState(null);
  const [theme, setTheme] = React.useState('light');
  const [playbackRate, setPlaybackRate] = React.useState(1);

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={theme}>
        <PlaybackRateContext.Provider value={playbackRate}>
          <Homepage />
        </PlaybackRateContext.Provider>
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}
```

我们常常会让开发者惊讶 *want* 来使用多个上下文。 这样把它们拼在一起不简单吗?

```jsx
export const AppContext = React.createContext();

function App() {
  const [user, setUser] = React.useState(null);
  const [theme, setTheme] = React.useState('light');
  const [playbackRate, setPlaybackRate] = React.useState(1);

  return (
    <AppContext.Provider value={{ user, theme, playbackRate }}>
      <Homepage />
    </AppContext.Provider>
  );
}
```

虽然这乍一看可能看起来简单一些,但有两种理由说明,为每个不同的关切创造个别环境是一种既定的最佳做法:

1. 有潜在的性能效益(我们会在课程的稍后阶段更多地了解这一点).
2. 它可以提高代码的可读性.

第二点可能令人惊讶:毕竟,该代码似乎更可读,只用一个 `AppContext`对不对?

是这样的:*this example is *疯狂* unrealistic.** In reality, each concern often has a bunch of other *东西*.

让我们看看一个更现实的例子:

```jsx
import React from 'react';
import useSWR from 'swr';

import { COLORS } from './constants';
import Homepage from './Homepage';

export const UserContext = React.createContext();
export const ThemeContext = React.createContext();
export const PlaybackRateContext = React.createContext();

const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-current-user';

async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  if (!json.ok) {
    throw json;
  }

  return json.user;
}

function App() {
  const {
    data: user,
    error: userError,
    mutate: mutateUser,
  } = useSWR(ENDPOINT, fetcher);

  const [theme, setTheme] = React.useState(() => {
    return window.localStorage.getItem('color-theme') || 'light';
  });

  const [playbackRate, setPlaybackRate] = React.useState(1);

  React.useEffect(() => {
    window.localStorage.setItem('color-theme', theme);
  }, [theme]);

  const toggleTheme = React.useCallback(() => {
    setTheme((currentTheme) => {
      return currentTheme === 'light' ? 'dark' : 'light';
    });
  }, []);

  const colors = COLORS[theme];

  const logOut = React.useCallback(() => {
    mutateUser({
      user: null,
    });
  }, [mutateUser]);

  const editProfile = React.useCallback((newData) => {
    mutateUser({
      user: {
        ...user,
        ...newData
      },
    });
  }, [user, mutateUser]);

  const resetPlaybackRate = React.useCallback(() => {
    setPlaybackRate(1);
  }, []);

  return (
    <UserContext.Provider value={{ user, logOut, editProfile }}>
      <ThemeContext.Provider value={{
        theme,
        toggleTheme,
        colors,
      }}>
        <PlaybackRateContext.Provider
          value={{
            playbackRate,
            setPlaybackRate,
            resetPlaybackRate,
          }}
        >
          <Homepage />
        </PlaybackRateContext.Provider>
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}

export default App;
```

这是 *a lot* 基本上,我们三个问题都有另外的东西:

- 那个
  
  用户
  
  正在用 SWR 获取对象, 就像我们得知的那样
  
  在最后一个模块中
  
  。我们也有一些用于共同行动的辅助功能,例如记录或编辑用户
- 那个
  
  主题
  
  正如我们所看到的那样,州政府一直坚持在当地的Storage
  
  效果演习
  
  。它也有从
  
  颜色
  
  变量和 a
  
  切换主题
  
  帮助函数
- 那个
  
  播放范围
  
  状态有一个
  
  重置 PlaybackRate 服务器
  
  帮助函数 。

结果, `App.js` 感觉 *really* 杂乱无章,难解此经.

为了改善这种状况,我们将使用 *provider component pattern*.

首先,我们将创建一个新的组件, `UserProvider`,在新文件中。 这一构成部分将管理与“用户”问题有关的一切事务。

与用户有关的一切都会被移过:

```jsx
import React from 'react';
import useSWR from 'swr';

export const UserContext = React.createContext();

const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-current-user';

async function fetcher(endpoint) {
  const response = await fetch(endpoint);
  const json = await response.json();

  if (!json.ok) {
    throw json;
  }

  return json.user;
}

function UserProvider({ children }) {
  const { data: user, error: userError, mutate: mutateUser } = useSWR(
    ENDPOINT,
    fetcher
  );

  const logOut = React.useCallback(() => {
    mutateUser({
      user: null,
    });
  }, [mutateUser]);

  const editProfile = React.useCallback(
    (newData) => {
      mutateUser({
        user: {
          ...user,
          ...newData,
        },
      });
    },
    [user, mutateUser]
  );

  return (
    <UserContext.Provider
      value={{ user, logOut, editProfile }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
```

我们将导出上下文本身作为命名导出,组件作为默认导出.

这个部件最终是包着的 `UserContext.Provider`,我们得到的组件 *from* React (通过打电话) `React.createContext()`).

内部 `App`,我们会使用 `UserProvider` 在同一个地方,我们用 `UserContext.Provider`:

```jsx
// App.js
function App() {
  // Theme and playbackRate stuff unchanged

  return (
    <UserProvider>
      <ThemeContext.Provider value={{
        theme,
        toggleTheme,
        colors,
      }}>
        <PlaybackRateContext.Provider
          value={{
            playbackRate,
            setPlaybackRate,
            resetPlaybackRate,
          }}
        >
          <Homepage />
        </PlaybackRateContext.Provider>
      </ThemeContext.Provider>
    </UserProvider>
  );
}
```

我们还需要更新以下内容: *consume* 来更新这个新文件:

```jsx
// Homepage.js
import { UserContext } from './UserProvider';
```

使用这种模式有两个好处:

1. 所有与
  
  用户
  
  包括状态、数据对比和上下文,将分为1个点。
2. 那个
  
  应用
  
  组件被解开,让我们快速了解应用程序的结构,而不会在细节中被淹没。

这就是我们 `App` 组件将查看如果我们为所有三个关切建立提供者组件:

```jsx
import Homepage from './Homepage';
import UserProvider from './UserProvider';
import ThemeProvider from './ThemeProvider';
import PlaybackRateProvider from './PlaybackRateProvider';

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
```

这种模式可能很难解析,但希望一旦你自己尝试,下面就更有意义了!

> 视频跳过 。
