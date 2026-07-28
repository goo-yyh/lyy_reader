# Key

你可能已经注意到，在上一课的示例中，控制台会显示一条警告：

Warning: Each child in a list should have a unique "key" prop.

当我们向 React 提供一个元素数组时，还需要通过唯一标识每个元素来帮助 React。

在 CRM 应用中，可以这样解决这个问题：

```jsx
const data = [
  {
    id: 'sunita-abc123',
    name: 'Sunita Kumar',
    job: 'Electrical Engineer',
    email: 'sunita.kumar@acme.co',
  },
  // ✂️ Other contacts trimmed
];
function App() {
  return (
    <ul>
      {data.map(contact => (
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
```

恰好，`data` 数组中的每个联系人都有一个唯一标识符 `id`。把这个字符串赋给 `key` 后，React 的警告就会消失。

下面给出可以自行修改并观察行为的完整示例。

`key` 的作用，是唯一标识每一个 React 元素。

## 为什么需要 key？

学习新知识时，如果讲解者只告诉我**应该做什么**，却不说明**为什么有必要这样做**以及**它如何工作**，我总会觉得少了关键的一环。

这件事确实有点奇怪：为什么 React 要求我们为每个元素添加唯一的 `key`？它不能自己判断吗？

下面从整体上解释原因：

- 要理解 `key` 的每一个细节，需要深入研究 React 的渲染器。现阶段先掌握一个高层心智模型就足够了。
- 数据发生变化时，React 并不知道具体执行了什么操作。它只能看到变化前后的两个快照，因此必须自行推断如何修改 DOM，才能让它与新快照一致。
- 实现这种变化的方法有无数种，React 无法凭空知道该选择哪一种。它可以删除旧项目再添加新项目，也可以直接修改已有项目。
- 不同做法的性能表现不同，而且某些做法还可能引发边界情况中的错误。
- `key` 为 React 指明了正确路径。只要每个项目在所有快照中都有稳定且唯一的标识，React 就能准确判断应该执行什么操作，从而获得更好的性能，并避免边界问题。
- 如果这些内容暂时还不够直观，也不必担心。课程后面还会继续深入讲解 `key`。

## key 会保存在哪里？

上一节从整体上说明了 `key` 的用途以及它为什么必不可少。

不过，`key` 还有一个更底层的小谜题。

看看下面这段 JSX：

```jsx
const element = (
  <ContactCard
    key="sunita-abc123"
    name="Sunita Kumar"
    job="Electrical Engineer"
    email="sunita.kumar@acme.co"
  />
);
```

乍看之下，我们似乎向这个组件传入了四个 prop：`key`、`name`、`job` 和 `email`。

但如果在 `ContactCard` 组件中加入 `console.log`，就会发现少了一个值：

```jsx
function ContactCard({ key, name, job, email }) {
  console.log(key); // undefined
  console.log(name); // 'Sunita Kumar'
  console.log(job); // 'Electrical Engineer'
  console.log(email); // 'sunita.kumar@acme.co'

  return (
    <li className="contact-card">
      {/* ✂️ Removed for brevity */}
    </li>
  );
}
```

我们明明指定了四个 prop，组件却只收到了三个：`key` 并没有被传进来。

**原因是：** React 中有少量保留字段，`key` 就是其中之一。当我们为 React 元素设置 `key` 时，并不是在为组件设置 prop。

为了弄清楚这件事，先去掉 JSX，看看对应的原生 JavaScript：

```js
const element = React.createElement(
  ContactCard,
  {
    key: 'sunita-abc123',
    name: 'Sunita Kumar',
    job: 'Electrical Engineer',
    email: 'sunita.kumar@acme.co',
  }
);
```

到这里，`key` 看起来仍然很像一个 prop。我们继续往下分析。

这段代码调用了 `React.createElement` 函数。顾名思义，它会创建一个 React 元素。执行后得到的结果大致如下：

```js
const element = {
  type: ContactCard,
  key: 'sunita-abc123',
  props: {
    name: 'Sunita Kumar',
    job: 'Electrical Engineer',
    email: 'sunita.kumar@acme.co',
  }
}
```

这下就清楚了：`React.createElement()` 使用我们提供的数据创建了一个 React 元素，而 `key` 位于这个元素对象的顶层。

正如 [“Build Your Own React” 课程](../01_fundamentals/04_build_your_own_react.md)中所讲，React 元素是用于**描述** React 应该创建什么内容的 JavaScript 对象。在这个例子中，它描述了一个需要渲染的 `ContactCard` 组件。

**`key` 标识的是某个特定的 React 元素。** 它属于元素本身，并不是需要传递给组件的数据。

这里已经涉及比较深入的概念。元素与组件之间的关系会贯穿整门课程，我们之后还会反复讨论。

现阶段只需记住：`key` 看起来像 prop，但实际上是 React 用来标识 React 元素的特殊字段。
