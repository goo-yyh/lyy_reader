# 缩小组件能力范围

最小权限原则要求参与者只获得完成工作所需的能力。在组件设计中，更准确的说法通常是**最小授权**：只传递足以让子组件完成职责的最窄回调或值。

![包含苹果、香蕉和胡萝卜的购物清单](../../images/07_happy_practices_12_01_screenshot_of_the_shopping_list_app_showing_3_items_on_the_list_apple_banana_car.png)

## setter 会暴露存储机制

假设表单只需添加项目。传入原始状态 setter，会让它拥有替换整个集合的能力：

```jsx
function ShoppingList() {
  const [items, setItems] =
    React.useState([]);

  return (
    <AddNewItemForm
      setItems={setItems}
    />
  );
}
```

子组件现在既能追加，也能删除、重排、替换，甚至提供形状错误的值：

```js
setItems([]);
setItems(5);
setItems((current) => [...current].reverse());
```

TypeScript 可以拒绝部分错误形状，但无法表达这个表单只允许追加、不能执行其他操作。

## 传递领域操作

让父组件继续拥有集合与项目构造逻辑：

```jsx
// ShoppingList.js
import React from 'react';

import AddNewItemForm from './AddNewItemForm';

function ShoppingList() {
  const [items, setItems] =
    React.useState([]);

  function addItem(rawLabel) {
    const label = rawLabel.trim();

    if (label.length === 0) {
      return;
    }

    const item = {
      id: crypto.randomUUID(),
      label,
    };

    setItems((current) => [
      ...current,
      item,
    ]);
  }

  return (
    <section>
      <h1>Shopping list</h1>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            {item.label}
          </li>
        ))}
      </ol>
      <AddNewItemForm
        onAddItem={addItem}
      />
    </section>
  );
}

export default ShoppingList;
```

```jsx
// AddNewItemForm.js
import React from 'react';

function AddNewItemForm({
  onAddItem,
}) {
  const [label, setLabel] =
    React.useState('');
  const inputId = React.useId();
  const isBlank =
    label.trim().length === 0;

  function handleSubmit(event) {
    event.preventDefault();

    if (isBlank) {
      return;
    }

    onAddItem(label);
    setLabel('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={inputId}>
        New item
      </label>
      <input
        id={inputId}
        value={label}
        required
        onChange={(event) => {
          setLabel(event.target.value);
        }}
      />
      <button
        type="submit"
        disabled={isBlank}
      >
        Add item
      </button>
    </form>
  );
}

export default AddNewItemForm;
```

表单只能请求一种操作：添加这个标签。它无法清空列表，也不依赖列表的存储形状。父组件会修剪标签、在事件期间生成 ID，并使用函数式更新，从而保护不变量。

回调还建立了稳定边界。父组件日后可以增加重复检查、分析、持久化、乐观更新，或用 reducer 替换 `useState`，而无需改变表单 API。

## 这不是安全边界

同一 JavaScript 应用中的组件并不是互相隔离的安全主体。范围狭窄的回调无法阻止恶意代码导入其他模块或访问同一运行环境。它的价值在于架构：

- 更难意外误用；
- 调用处可以看清职责；
- 状态表示保持私有；
- 测试可以断言领域操作，而不是 setter 细节；
- 重构影响的消费者更少。

真正的安全保障仍然需要服务端授权与数据校验。

## 何时可以传递 setter

setter 并非天然错误。当子组件确实共同拥有完整值、组件紧密共置，或自定义 Hook 有意暴露同一种状态原语时，传递 setter 可能很合理。

比较下面两种契约：

```jsx
<Dialog onClose={closeDialog} />

<Dialog setOpen={setOpen} />
```

如果子组件只需关闭对话框，`onClose` 能更准确地表达职责，也不会赋予它打开或切换对话框的能力。如果子组件是 `open` 的完整编辑器，更宽的 setter 可能才准确。

如果为每一种可能转换都创建单独回调会让 API 过于嘈杂，也不必强行拆分。一组连贯的领域操作或 reducer dispatch 更容易扩展：

```jsx
<CartEditor
  onAddItem={addItem}
  onRemoveItem={removeItem}
  onChangeQuantity={changeQuantity}
/>
```

设计判断很简单：该属性描述的是子组件负责的工作，还是暴露了与职责无关的实现能力？应优先选择能够完成真实工作的最小连贯能力。
