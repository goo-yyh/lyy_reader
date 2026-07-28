# 键

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.02-keys

你可能注意到,在上一课, 我们得到一个控制台警告:

警告:列表中的每个孩子都应该有一个独特的"钥匙"道具.

当我们付出 React 我们还需要帮助 React 通过对每个元素进行唯一识别而退出。

我们如何在客户关系管理应用程序中解决这个问题:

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

方便的,我们的联系人 `data` 阵列有独特的标识符, `id`我们把绳子设定为 `key`,则 React 警告将消失。

这是活沙盒 如果你想自己玩的话

A. 目的 `key` 将每个 React 键。

## 为什么需要钥匙?

我的一个私人宠物尿尿 当我学到一些东西时 就是教官告诉我 *what* 做,但不会 *why* 有必要或 *how* 它的工作原理。

这似乎有点奇怪,对不对? 为什么 React 需要我们给每个元素做一个独特的注释 `key`它不能解决这一点 自己?

师便打.

视频摘要

- 为了
  
  痷
  
  要知道为什么钥匙是必需的 我们需要深入到 React 铸造器。 后期课程会到达,但目前仍坚持高层次总结问题.
- React 并不知道我们改变数据时会发生什么 全体 React 见是前后. React 一定要想办法改变 DOM 匹配此新快照。
- 有无限的可能性,和 React 根本不知道要拿哪个 它可以删除和添加新项目,也可以编辑现有项目。
- 从业绩角度看,不同的做法具有不同的影响。 也有边缘的bug可能出现.
- 存在要显示的密钥 React 路线。 通过在所有快照中单独识别每个物品, React 能够确切地确定该做什么,确保最佳业绩和没有边缘问题。
- 不要担心,如果这仍然 使一吨意义。 以后我们再学习钥匙

> 视频跳过 。

## 它会去哪?

因此,之前的视频在非常高的水平上谈到了钥匙,从目的和为什么有必要来说.

**There's another little mystery with keys.** 这个更低级

看看这个 JSX:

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

乍一看,它会 *seems* 就像我们给了这个四元道具: `key`, `name`, `job`,以及 `email`.

但是,如果我们加一个 `console.log` 给这个 `ContactCard` 部件,我们会注意到 东西的缺失:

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

我们已经指定了4个道具,但只有3个通过! `key` 未提供。

**Here's the deal:** “保留词”有少数 React. `key` 是一个特殊术语。 当我们申请一个 `key` 改为: React 元素,我们不是 *actually* 设为道具。

我们来调查一下 首先,让我们先看看这个 JavaScript,没有 JSX:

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

那个... 到目前为止, `key` 仍然看起来像一个道具。 让我们继续前进。

这个代码显示我们呼叫 `React.createElement` 函数。 如名称所暗示,此函数将创建一个 React 键。 如果我们执行这个代码, 我们就会留下类似的东西:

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

*Ah-ha!* 那个 `React.createElement()` 函数将我们的数据用于生成 React 元素,该元素具有 `key` 作为顶级财产!

正如我们所见 [“Build Your Own React” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01.01-byor), React 要素是: JavaScript 对象 *describe* 一个东西 React 需要创建。 在这种情况下,要件说明a `ContactCard` 需要提供的组件。

*Keys identify a particular React element.* 这是元素本身的财产,不是需要传递给组件的东西!

**We're getting into some pretty advanced territory here.** A. 国际关系 *elements* 和 *components* 我们整个课程都会重新审视 我不想走太远

现在,重要的是要明白这一点: `key` *looks* 像道具,但这是特别的事情 React 用于识别 React 元素。
