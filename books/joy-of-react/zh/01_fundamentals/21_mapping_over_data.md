# 映射数据

假设 CRM 中的联系人数据保存在 `data` 数组里。我们的目标是为数组中的每位联系人创建一个 `<ContactCard>` 元素，并传入姓名、职位和电子邮件。

Vue、Angular 等框架会提供专门的模板指令来完成迭代；React 则直接使用 JavaScript，没有额外的“React 循环语法”。

> 提示
>
> JSX 可以直接渲染数组，React 会依次处理其中的每个元素。
>
> 如果不熟悉数组方法，可以先阅读 [“数组迭代方法”](../12_javascript_primer/10_array_iteration_methods.md)。

## 使用 `.map()` 创建元素

- React 不需要 `v-for` 或 `#each` 一类模板指令。
- JSX 可以接收数组。例如，渲染 `{['hello', 'world']}` 会在 DOM 中得到文本 `helloworld`。
- 因此，只要创建一个 React 元素数组，再把它放进 JSX 即可。
- 创建数组有许多方式，最常用的是 `.map()`。我们可以调用 `data.map()`，为每条联系人数据返回一个 `<ContactCard>`，并把结果放入 `<ul>` 的表达式插槽。
- `.slice()`、`.filter()` 等普通 JavaScript 数组方法也可以先筛选数据，再交给 JSX 渲染。

完整解答如下：

```jsx
import ContactCard from './ContactCard';

const data = [
  {
    id: 'sunita-abc123',
    name: 'Sunita Kumar',
    job: 'Electrical Engineer',
    email: 'sunita.kumar@acme.co',
  },
  {
    id: 'henderson-def456',
    name: 'Henderson G. Sterling II',
    job: 'Receptionist',
    email: 'henderson-the-second@acme.co',
  },
  {
    id: 'aio-ghi789',
    name: 'Aoi Kobayashi',
    job: 'President',
    email: 'kobayashi.aoi@acme.co',
  },
];

function App() {
  return (
    <ul>
      {data.map((contact) => (
        <ContactCard
          key={contact.id}
          name={contact.name}
          job={contact.job}
          email={contact.email}
        />
      ))}
    </ul>
  );
}

export default App;
```

每个列表元素还需要稳定且唯一的 `key`。上例使用联系人已有的 `id`；下一节会详细说明 `key` 的作用。

## 箭头函数中的隐式返回

下面的写法不会渲染任何联系人卡片：

```jsx
return (
  <ul>
    {data.map((contact) => {
      <ContactCard
        name={contact.name}
        job={contact.job}
        email={contact.email}
      />
    })}
  </ul>
);
```

问题在于回调函数使用了花括号，却没有显式 `return`。要让 `.map()` 得到 `<ContactCard>` 元素，必须返回它：

```jsx
return (
  <ul>
    {data.map((contact) => {
      return (
        <ContactCard
          key={contact.id}
          name={contact.name}
          job={contact.job}
          email={contact.email}
        />
      );
    })}
  </ul>
);
```

箭头函数有两种常见写法：

- 使用花括号时，函数体可以包含多条语句，但必须显式写 `return`。
- 省略花括号时，只能提供一个表达式，该表达式会被隐式返回。为了方便排版，通常会用圆括号包住多行 JSX。

更多细节可参考 JavaScript 入门模块的 [“箭头函数”](../12_javascript_primer/05_arrow_functions.md)。

## JSX 中的 JavaScript，再回到 JSX

React 中经常出现这样的嵌套结构：

```jsx
<ul>
  {items.map((item) => (
    <li key={item.id}>{item.label}</li>
  ))}
</ul>
```

外层是 JSX，花括号创建 JavaScript 表达式插槽，`.map()` 回调里又返回 JSX。JSX 编译器可以正常处理这种嵌套。其结果大致等价于：

```js
React.createElement(
  'ul',
  {},
  items.map((item) =>
    React.createElement(
      'li',
      { key: item.id },
      item.label
    )
  )
);
```
