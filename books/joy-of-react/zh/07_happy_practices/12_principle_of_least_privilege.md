# 最低特权原则

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/06-principle-of-least-privilege

视频摘要

我们再来谈谈模块2:“购物清单”的例子。

![Screenshot of the “shopping list” app, showing 3 items on the list: apple, banana, carrot](../../images/07_happy_practices_12_01_screenshot_of_the_shopping_list_app_showing_3_items_on_the_list_apple_banana_car.png)

在我的解决办法中,我创造了一个 `handleAddItem` 函数,并传递到儿童部分:

```jsx
function App() {
  const [items, setItems] = React.useState([]);

  function handleAddItem(label) {
    const newItem = {
      label,
      id: Math.random(),
    };

    const nextItems = [...items, newItem];
    setItems(nextItems);
  }

  return (
    <div className="wrapper">
      <div className="list-wrapper">
        ...
      </div>
      <AddNewItemForm
        handleAddItem={handleAddItem}
      />
    </div>
  );
}
```

很多学生都想知道 为什么我这样安排事情 直接传递州际功能不简单吗?.

```jsx
function App() {
  const [items, setItems] = React.useState([]);

  return (
    <div className="wrapper">
      <div className="list-wrapper">
        ...
      </div>
      <AddNewItemForm
        setItems={setItems}
      />
    </div>
  );
}
```

这种办法 *works*但有一个原因,我 安排事情的方式。 与我所学最重要的心理模型之一有关 React编号: *principle of least privilege*.

这个术语来自安全领域,它与减少一个组织的每个成员的访问/授权量有关。

假设我做银行出纳 为了完成我的工作,我需要授权 去为新客户开户 或者处理存款 但我也许 *shouldn't* 能够发放抵押贷款,或买卖股票期权。 那些东西不属于我的角色范围, 所以计算机系统不应该授权我 执行那些行动。

现在, **let's imagine that every component in our app is a member of our organization.**

那个 `AddNewItemForm` 组件有一个任务:它需要能够将新项目推到当前项目清单的末尾。

当我们给它一个状态完善的功能, 我们给予它 *so much more power than that*。例如,它可以删除所有当前项目:

```js
// Erases all previously-saved items:
setItems([]);
```

或者,它可以完全打破应用程序, 通过设置到一个非阵列的东西:

```js
setItems(5);
```

相比之下,在我的最初解决方案中, `AddNewItemForm` 组件不能做任何 的东西。 它唯一能做的就是将新项目推入阵列:

```jsx
function AddNewItemForm({ handleAddItem }) {
  const [label, setLabel] = React.useState('');

  return (
    <div className="new-list-item-form">
      <form
        onSubmit={(event) => {
          event.preventDefault();

          handleAddItem(label);

          setLabel('')
        }}
      >
        ...
      </form>
    </div>
  );
}
```

此组件仍然可以断开( 例如调用 ) `handleAddItem` 以随机数字代替 `label`)),但它的力量却要小得多. 无法造成如此众多的问题.

现在,你可能觉得这个概念听起来有点奇怪。 部件不灵敏! 不管是哪种方式,都是我们开发商决定要传递什么 `setItems`我们不会恶意通过一个数字! 为什么我们叫哪里就有什么关系 `setItems`?

这是其中之一 真正有意义 在规模。 这个例子在整个应用中只有不到150行的代码. 但如果我们用密码库 *hundreds of thousands* 代码线? 如果我们是50个开发商中的1个呢?

在这样的现实世界生产环境里, 我们经常被扔进我们根本不熟悉的密码库的角落。 你可能受命修补 `AddNewItemForm` 组件, 却不知道它是如何工作的!

在那种情况下 *so so easy* 引入微妙的虫子。 所以,我们给予我们部件的特权越少, 我们就会遇到的问题就越少。

> 视频跳过 。

这是最初的解决方案,与 `handleAddItems` 处理器函数 :

这是不推荐的替代方案 我们直接通过州议会的功能:

```html
import React from 'react';

import AddNewItemForm from './AddNewItemForm';

function App() {
  const [items, setItems] = React.useState([]);
  
  return (
    <div className="wrapper">
      <div className="list-wrapper">
        <ol className="shopping-list">
          {items.map(({ id, label }) => (
            <li key={id}>{label}</li>
          ))}
        </ol>
      </div>
      <AddNewItemForm
        setItems={setItems}
      />
    </div>
  );
}

export default App;
```
