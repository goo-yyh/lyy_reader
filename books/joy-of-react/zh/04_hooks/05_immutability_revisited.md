# 再谈不可变性

React 经常通过**引用身份**判断对象和数组是否变化。理解不可变更新为什么会创建新引用，能够帮助我们继续学习渲染快照、Effect 依赖和记忆化。

## 引用身份与渲染快照

假设组件有一个 `user` 状态，初始值为 `{ name: 'Ivy' }`。在普通 JavaScript 中，可以执行 `user.name = 'Ava'` 直接修改对象；但 React 状态不应这样原地改变。

正确做法是把一个新对象交给 setter：

```jsx
import React from 'react';

const INITIAL_STATE = { name: 'Ivy' };
window.stateValues = [INITIAL_STATE];

function App() {
  const [user, setUser] = React.useState(
    INITIAL_STATE
  );

  return (
    <>
      <button
        onClick={() => {
          const nextUser = {
            name: generateNewName(),
          };

          setUser(nextUser);
          window.stateValues.push(nextUser);
        }}
      >
        Edit name
      </button>

      <div>{JSON.stringify(user, null, 2)}</div>
    </>
  );
}

const NAMES = [
  'Kai',
  'Ivy',
  'Ava',
  'Leo',
  'Ada',
  'Mae',
  'Mia',
  'Anna',
  'Cal',
  'Ram',
  'Sri',
  'Sai',
  'Adi',
  'Jay',
  'Ren',
  'Aoi',
  'Ryo',
];

function generateNewName() {
  return NAMES[
    Math.floor(Math.random() * NAMES.length)
  ];
}

export default App;
```

示例中的 `window.stateValues` 只是观察工具，用来保存每次创建的对象引用；真实应用不需要这样记录状态。每次点击都会创建新的 `nextUser` 对象，再请求一次渲染。

即使两个对象都写成 `{ name: 'Ava' }`，只要它们分别创建，就是两个不同引用。相反，如果状态还有一个 `items` 数组，而某次更新只改变 `user`，新旧渲染可以继续指向同一个 `items` 数组。没有变化的数据不需要复制。

这会形成几个重要结论：

- 每次渲染都得到当时 props 与 state 的固定值。事件处理函数会闭包捕获所属渲染中的这些值。
- 更新对象或数组时，要为发生变化的路径创建新引用；未变化的分支可以安全复用旧引用。
- 如果原地修改对象后仍把同一个引用传给 setter，React 可能认为值没有变化，不会按预期重新渲染。
- Effect 依赖、`React.memo`、`useMemo` 和 `useCallback` 都会用到引用是否相同这一信息。
- 旧渲染不再可达后，其对象最终会由 JavaScript 垃圾回收器释放，不需要手动清理。

不可变更新并不意味着复制整个应用状态。需要更新嵌套数据时，只复制从根到变化位置的各层容器，其余对象和数组仍可共享。

## “快照”到底是什么

这里的“快照”指一次渲染产生的视图，包含两部分：

1. 这次渲染读取到的 props 与 state 值。
2. 组件根据这些值返回的 React 元素，也就是对界面的描述。

快照不是某个必须能在内存中找到的独立 JavaScript 对象，而是理解渲染时数据边界的模型。一次状态更新不会修改已经发生的那次渲染；它会让 React 使用新状态再调用组件，产生下一张快照。

快照也不同于组件身份。只要相同类型、相同 key 的组件仍位于渲染树中的同一位置，React 就会保留它所拥有的状态。这里的“身份”是 React 管理的概念，不是函数组件对外暴露的某个 JavaScript 实例对象。同一个组件身份可以经历多次渲染，因此也会产生很多张快照。

可以把它们简化为：

- **组件身份**回答“这是渲染树中的哪一个已挂载组件，它拥有哪份状态”。
- **快照**回答“这一次渲染看到了什么值，并据此描述了什么界面”。

React 官方文档的 [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)也用事件处理和批量更新示例解释了这一模型。
