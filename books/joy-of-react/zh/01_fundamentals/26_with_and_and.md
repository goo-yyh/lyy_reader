# 与 .

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.02-and-and

使用一个 `if` 声明是,我们需要把逻辑拉高,远离其他标记。 虽然这是完全有效的,但它 *can* 更难理解一个组件的结构,特别是更大和更复杂的组件的结构. 我们不得不跳遍各地 才能明白什么会回来!

幸好我们有办法安插 `if` 我们的逻辑 JSX: 使用 `&&` 操作员。

我们是这样做的:

内 JavaScript, `&&` 是一个 **control flow operator**它的工作有点像如果/else, 除了它是一个 *expression* 代替 *statement*.

为了帮助我们了解这里实际发生的情况, 让我们看看完全一样的逻辑, 但用 `if`/`else`:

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

那个 `&&` 据说操作员是一个“控制流”操作员,因为,就像如果/过去一样,它总是会导致走两种路径之一。

如果左手值为 (`isOnline`)是 falsy,表达式短路,并评价到 `isOnline`,决定 `false`但是,如果这一价值是真实的,它就会对操作者右手边的任何东西进行评估(例如:`<div className="green-dot" />`).

你可以考虑 `&&` 操作员有点像夜总会保镖 如果你想用假身份证进去 保镖不会让你进入 React 元素在另一边。 如果价值是真实的,但是,保镖解开天鹅绒绳 我们被允许进入 React 键。

![Illustration of a bouncer in front of velvet ropes. Behind the ropes is the code “<div className='green-dot' />”](../../images/01_fundamentals_26_01_illustration_of_a_bouncer_in_front_of_velvet_ropes_behind_the_ropes_is_the_code.png)

这一概念在下文中作了更深入的解释。 JavaScript 入门课 [“Logical Operators” 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/10-logical-operators).

## 常见的获得查: 0 号

考虑这种情况:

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

我们有一个组成部分, `ShoppingList`,而且如果我们在购物清单中至少有一个项目,那么使这个部分真正有意义。

如果你已经使用 JavaScript 暂时,你可能知道 每一个数字在 JS 真实 *except* 0.0是唯一的病态数字,就像如何 `''` 是唯一的病态字符串。

因此,这样做似乎是有道理的。 若为 `numOfItems` 里面至少有一个东西, 它会是真实的, 我们会使 `<ShoppingList>` 键。 如果我们有零项,我们应该跳过它。

但看看当我们实际运行这个设置时会发生什么:

```html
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

и挡 `0` 被送进监狱!

为什么这样? 我们必须牢记两点:

1. 那个
  
  &&
  
  操作员不返回
  
  真实
  
  或
  
  虚假
  
  返回左侧或右侧。 因此,当我们的列表为空时,这个表达式会评估到
  
  0
  
  .
2. React 你给它的任何数字,甚至零!

React 将忽略大多数的病态值,如 `false` 或 `null`但它不会忽略数字0。

其实,让我们看看如何 React 处理所有不同的疟体值:

```html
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

React 将实际使数字 `0`当我们想到它,这是有道理的。 我们有很多情况 *want* 将此数字改为:

```jsx
function Banner({ ticketsRemaining }) {
  return (
    <h2>
      Number of JIRA tickets left: {ticketsRemaining}.
    </h2>
  );
}
```

若为 `ticketsRemaining` 等于 `0`,我们要显示数字 `0`不是空的空间!

### 解决方案: 总是使用带有 QQ 的布尔值

避免随机 `0` 我建议遵循“金刚规则”:确保左手边 `&&` 总是对布尔值进行评价,或者 `true` 或 `false`.

例如,我们可以检查数字是否大于零:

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

我真的很喜欢这个方法。 我们非常具体 条件是什么 如果我们在购物名单上有1个或更多项目 `<ShoppingList>` 键。 “大于”操作者(`>`) 总是产生布尔值,或者 `true` 或 `false`.

我们还可将任何非布尔值转换为布尔值,使用 `!!`:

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

如果你不知道这是怎么回事 `!!`检查 JavaScript 初级课程 [Truthy and Falsy 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/09-truthy-falsy).

> ESLint规则
>
> 有一条简便的ESLint规则会警告您,当您的表达方式有可能造成意外 `0` 或 `NaN` 出现在UI: [jsx-no-leaked-render](https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/jsx-no-leaked-render.md)我个人没有使用过,因为我最近才得知,但似乎很有帮助,特别是当你还在学习 JSX 和它的诡异!
>
> 你可以在游戏中更多地了解ESLint [Tools of the Trade 👀](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/05-eslint) 参考模块。
