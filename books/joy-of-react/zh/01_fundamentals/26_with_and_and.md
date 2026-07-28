# 使用 &&

使用 `if` 语句有一个缺点：我们必须把条件逻辑移到上方，使它远离相关标记。这种写法完全有效，但在规模较大、结构较复杂的组件中，可能让代码更难理解。为了弄清组件最终返回了什么，我们不得不在不同位置之间来回查看。

好在，我们可以使用 `&&` 运算符，直接在 JSX 中嵌入类似 `if` 的条件逻辑。

在 JavaScript 中，`&&` 是**逻辑与运算符**。它采用短路求值并产生一个值，因此可以放进 JSX 表达式插槽。

为了看清它实际执行的逻辑，下面使用 `if`/`else` 表达完全相同的行为：

```jsx
function Friend({ name, isOnline }) {
  let prefix;
  if (isOnline) {
    prefix = <div className="green-dot" />;
  } else {
    prefix = isOnline;
  }

  return (
    <li className="friend">
      {prefix}
      {name}
    </li>
  );
}
```

如果左侧的值 `isOnline` 是假值，求值会停止，表达式返回这个左侧值。如果左侧是真值，JavaScript 才会计算并返回右侧内容，即 `<div className="green-dot" />`。

你可以把 `&&` 想象成夜店门口的保安。如果你拿着假证件，保安就不会放你进入，也就无法访问另一侧的 React 元素；如果左侧的值为真，保安就会解开隔离绳，让你继续访问右侧的元素。

![隔离绳前站着一名保安，绳子后方是代码 “<div className='green-dot' />”](../../images/01_fundamentals_26_01_illustration_of_a_bouncer_in_front_of_velvet_ropes_behind_the_ropes_is_the_code.png)

## 常见陷阱：数字 0

看看下面的场景：

```jsx
function App() {
  const shoppingList = ['avocado', 'banana', 'cinnamon'];
  const numOfItems = shoppingList.length;

  return (
    <div>
      {numOfItems && (
        <ShoppingList items={shoppingList} />
      )}
    </div>
  );
}
```

这里有一个 `ShoppingList` 组件。只有当购物清单中至少有一项内容时，渲染它才有意义。

大多数数字都是真值，但 `0`、`-0` 和 `NaN` 是假值；空字符串 `''` 也是假值。

因此，上面的写法似乎很合理：如果 `numOfItems` 至少为 `1`，它就是真值，应用会渲染 `<ShoppingList>` 元素；如果它为 `0`，则应跳过该元素。

但实际运行下面的代码时，会发生意外：

```jsx
import ShoppingList from './ShoppingList';

function App() {
  const shoppingList = [];
  const numOfItems = shoppingList.length;

  return (
    <div>
      {numOfItems && (
        <ShoppingList items={shoppingList} />
      )}
    </div>
  );
}

export default App;
```

页面最终会渲染出一个 `0`。

要理解原因，需要记住两件事：

1. `&&` 运算符不会固定返回 `true` 或 `false`，而是返回左侧或右侧的值。因此，当列表为空时，这个表达式的求值结果是 `0`。
2. React 会渲染你交给它的任何数字，包括 `0`。

React 会忽略 `false`、`null` 等大多数假值，却不会忽略数字 `0`。

下面看看 React 如何处理各种不同的假值：

```jsx
function App() {
  return (
    <ul>
      <li>false: {false}</li>
      <li>undefined: {undefined}</li>
      <li>null: {null}</li>
      <li>Empty string: {''}</li>
      <li>Zero: {0}</li>
      <li>NaN: {NaN}</li>
    </ul>
  );
}

export default App;
```

React 确实会渲染数字 `0`。仔细想想，这其实很合理，因为很多场景下我们就是希望显示它：

```jsx
function Banner({ ticketsRemaining }) {
  return (
    <h2>
      Number of JIRA tickets left: {ticketsRemaining}.
    </h2>
  );
}
```

如果 `ticketsRemaining` 等于 `0`，界面就应该显示数字 `0`，而不是留下一片空白。

### 左侧优先使用布尔条件

为了避免应用中莫名出现 `0`，建议遵守一条“黄金法则”：确保 `&&` 左侧的表达式始终求值为布尔值，也就是 `true` 或 `false`。

例如，可以明确检查数字是否大于零：

```jsx
function App() {
  const shoppingList = ['avocado', 'banana', 'cinnamon'];
  const numOfItems = shoppingList.length;

  return (
    <div>
      {numOfItems > 0 && (
        <ShoppingList items={shoppingList} />
      )}
    </div>
  );
}
```

这种写法准确描述了条件：购物清单中有一项或更多内容时，才渲染 `<ShoppingList>` 元素。“大于”运算符 `>` 会返回布尔值。

也可以使用 `!!`，把任何非布尔值转换为布尔值：

```jsx
function App() {
  const shoppingList = ['avocado', 'banana', 'cinnamon'];
  const numOfItems = shoppingList.length;

  return (
    <div>
      {!!numOfItems && (
        <ShoppingList items={shoppingList} />
      )}
    </div>
  );
}
```

> ESLint 规则
>
> ESLint 提供了一条实用规则 [jsx-no-leaked-render](https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/jsx-no-leaked-render.md)。当表达式可能导致意外的 `0` 或 `NaN` 出现在界面中时，它会发出警告。对于仍在熟悉 JSX 及其边界行为的学习者，这条规则尤其有帮助。
