# Context 与性能

`React.memo` 可以跳过一部分由父组件引起的渲染，但它无法阻止 Context 更新：

```jsx
import {
  memo,
  useContext,
} from 'react';

import {
  FavouriteColorContext,
} from './FavouriteColorProvider';

const Sidebar = memo(function Sidebar() {
  const {
    favouriteColor,
  } = useContext(FavouriteColorContext);

  return (
    <aside style={{ backgroundColor: favouriteColor }}>
      Sidebar
    </aside>
  );
});

export default Sidebar;
```

当距离组件最近的 Provider 收到不同的 `value` 时，React 会为读取该 Context 的组件安排渲染。React 使用 `Object.is` 比较前后两次 Context 值。`memo` 无法让消费者忽略新的 Context 值。

因此，一个经过记忆化的组件仍可能在以下情况下渲染：

- 自身状态发生变化；
- 某个 prop 比较结果不同；
- 它所读取的 Context 收到不同的值；
- React 出于其他实现原因需要渲染它。

记忆化始终只是性能优化，绝不能成为代码正确运行的前提。

## 对象引用陷阱

Context 值经常用一个对象组合状态和操作：

```jsx
export const FavouriteColorContext =
  createContext(null);

function FavouriteColorProvider({ children }) {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  return (
    <FavouriteColorContext
      value={{
        favouriteColor,
        setFavouriteColor,
      }}
    >
      {children}
    </FavouriteColorContext>
  );
}
```

每次渲染都会创建一个新的对象字面量。即使 `favouriteColor` 没有变化、setter 也保持稳定，`Object.is(previousValue, nextValue)` 仍然是 `false`，因为两个对象的引用不同。

当 Provider 因无关原因重新渲染时，这一点就会产生影响：每个消费者都会看到一个新的 Context 值，并再次渲染。

## 练习：稳定 Context 值

下面的应用在 `App` 中保存了一个与颜色无关的 `count`。`ColorPicker` 会在每次渲染时记录日志。

### 验收标准

- 单击计数按钮必须更新显示的计数。
- 单击计数按钮不应渲染 `ColorPicker`。
- 修改颜色应使用新值渲染 `ColorPicker`。
- Context 消费者在 Provider 外使用时必须清楚地报错。

### 起始代码

```jsx
// FavouriteColorProvider.js
import {
  createContext,
  useContext,
  useState,
} from 'react';

export const FavouriteColorContext =
  createContext(null);

export function FavouriteColorProvider({
  children,
}) {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  const value = {
    favouriteColor,
    setFavouriteColor,
  };

  return (
    <FavouriteColorContext value={value}>
      {children}
    </FavouriteColorContext>
  );
}

export function useFavouriteColor() {
  const context = useContext(
    FavouriteColorContext
  );

  if (context === null) {
    throw new Error(
      'useFavouriteColor must be used inside FavouriteColorProvider'
    );
  }

  return context;
}
```

```jsx
// App.js
import {
  useState,
} from 'react';

import {
  FavouriteColorProvider,
} from './FavouriteColorProvider';
import ColorPicker from './ColorPicker';

function App() {
  const [count, setCount] = useState(0);

  return (
    <FavouriteColorProvider>
      <button
        type="button"
        onClick={() => {
          setCount((current) => current + 1);
        }}
      >
        Count: {count}
      </button>
      <ColorPicker />
    </FavouriteColorProvider>
  );
}

export default App;
```

```jsx
// ColorPicker.js
import {
  memo,
  useId,
} from 'react';

import {
  useFavouriteColor,
} from './FavouriteColorProvider';

const ColorPicker = memo(function ColorPicker() {
  console.info('ColorPicker rendered');

  const id = useId();
  const {
    favouriteColor,
    setFavouriteColor,
  } = useFavouriteColor();

  return (
    <label htmlFor={id}>
      Favourite color
      <input
        id={id}
        type="color"
        value={favouriteColor}
        onChange={(event) => {
          setFavouriteColor(event.target.value);
        }}
      />
    </label>
  );
});

export default ColorPicker;
```

### 解法

对传给 Context 的对象进行记忆化：

```jsx
// FavouriteColorProvider.js
import {
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

export const FavouriteColorContext =
  createContext(null);

export function FavouriteColorProvider({
  children,
}) {
  const [favouriteColor, setFavouriteColor] =
    useState('#EBDEFB');

  const value = useMemo(() => {
    return {
      favouriteColor,
      setFavouriteColor,
    };
  }, [favouriteColor]);

  return (
    <FavouriteColorContext value={value}>
      {children}
    </FavouriteColorContext>
  );
}

export function useFavouriteColor() {
  const context = useContext(
    FavouriteColorContext
  );

  if (context === null) {
    throw new Error(
      'useFavouriteColor must be used inside FavouriteColorProvider'
    );
  }

  return context;
}
```

`setFavouriteColor` 的引用是稳定的，因此 `favouriteColor` 是唯一会变化的依赖。父组件发生无关渲染时，现在可以复用同一个 `value` 引用。由于 `ColorPicker` 已被记忆化，而且它读取的 Context 值没有变化，因此可以跳过这次由父组件带来的渲染。

当 `favouriteColor` 变化时，`useMemo` 会返回一个新对象。Context 更新会正常到达 `ColorPicker`，这正是我们想要的行为。

## 不要把它变成通用规则

“始终记忆化每一个 Context 对象”这个说法过于绝对：

- 如果 Provider 只会在 Context 状态变化时渲染，记忆化对象可能什么也省不下来。
- 对于很小的消费者树，直接渲染可能比维护额外的记忆化逻辑更便宜。
- React Compiler 可以自动保留许多值和组件结果。
- `useMemo` 是性能优化，React 可能丢弃它的缓存；即使没有缓存，代码也必须保持正确。

只有当性能分析或架构表明，无关的 Provider 渲染确实造成了明显的消费者工作时，才需要稳定 Context 值。

## 记忆化 Provider 为什么是另一回事

给 Provider 组件包一层 `memo`，不能替代稳定它的 `value`：

```jsx
export default memo(FavouriteColorProvider);
```

`memo` 比较的是 Provider 组件收到的 props。在这个示例中，`children` 包含 React 元素对象；每当 `App` 渲染时，这些对象都会重新创建，所以 `children` prop 会变化，Provider 仍然会渲染。

在 Provider 的**所有** props 都稳定时，记忆化 Provider 可能有效，但它针对的是由父组件引起的 Provider 渲染。记忆化 `value` 针对的则是 Context 消费者所观察的订阅边界。这是两种不同的优化。

很多时候，更好的修复方法是调整结构：

- 把 Provider 移到持有无关状态的组件上方；
- 把无关状态下移；
- 从不会重新渲染的父组件传入稳定的 children；
- 把宽泛的 Context 拆成更窄的状态 Context 和操作 Context。

选择能够消除已测量开销的最小边界，同时保持清晰的数据流。
