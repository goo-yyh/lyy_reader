# 复合组件

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/06-compound-components

你可能偶尔会遇到一个组件库或其他第三方软件包 做一些奇怪的事情:

```jsx
// Example from React Bootstrap
import Dropdown from 'react-bootstrap/Dropdown';

function UserButton() {
  return (
    <Dropdown>
      <Dropdown.Toggle>
        Actions
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="/change-email">
          Change Email
        </Dropdown.Item>
        <Dropdown.Item href="/reset-pwd">
        Reset Password
        </Dropdown.Item>
        <Dropdown.Item href="/delete">
        Delete account
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
```

如果你不熟悉这种模式,那会很困惑. 为什么有些元素在名字中有点? 他们从哪里来?

这个图案叫做 *compound components.* **And honestly, I'm not a big fan.**

我根本不打算涵盖这个模式, 但令人沮丧的是,它被很多组件库和其他第三方软件包使用。 因此,在这个课中,我们将整理出正在发生的事情, 帮助你理解这个模式 当你在野外看到它。 我也将分享实现同样目标的其他方法.

## 大把戏

所以,这里有一个乐趣 JavaScript 怪诞: *functions can have properties.*

```js
function addNums(a, b) {
  return a + b;
}

addNums.hello = "world";

console.log(addNums.hello); // "world"
```

内 JavaScript, **functions are secretly objects.** 这意味着我们可以为他们分配属性,就像我们读/写对象上的属性一样.

这意味着我们可以将一个部件附加到另一个部件上,使用同样的标记:

```jsx
function Dropdown({ children }) {
  return (
    <div>{children}</div>
  );
}

function DropdownToggle({ children }) {
  return (
    <button>{children}</button>
  );
}
function DropdownMenu({ children }) {
  return (
    <nav>{children}</nav>
  );
}
function DropdownItem({ href, children }) {
  return (
    <a href={href}>{children}</a>
  );
}

Dropdown.Toggle = DropdownToggle;
Dropdown.Menu = DropdownMenu;
Dropdown.Item = DropdownItem;

export default Dropdown;
```

从语法角度看,这种模式就是这样运作的. 我们“挂”了一大堆较小的组成部分。

这是其中一种情况: JSX 能让事情变得有点迷惑 让他们看起来比真正的神奇 让我们来考虑这些复合组件是如何编译的:

```jsx
// in JSX:
<Dropdown.Item href="/change-email">
  Change Email
</Dropdown.Item>

// Compiled to JS:
React.createElement(
  Dropdown.Item,
  { href: '/change-email' },
  'Change Email'
)
```

我们正在访问 `Item` 属性 `Dropdown` 函数,它决定 `DropdownItem` 以上定义的组成部分。

## 备选结构

让我们看看另一种方法 我们可以构建的东西:

```jsx
function Dropdown({ children }) {
  return (
    <div>{children}</div>
  );
}

export function DropdownToggle({ children }) {
  return (
    <button>{children}</button>
  );
}
export function DropdownMenu({ children }) {
  return (
    <nav>{children}</nav>
  );
}
export function DropdownItem({ href, children }) {
  return (
    <a href={href}>{children}</a>
  );
}

export default Dropdown;
```

而不是把我们所有的次要部件都挂在 `Dropdown` 函数,我们 *exporting* 它们被命名为出口

然后,在消费者方面,我们可以进口和制造:

```jsx
import Dropdown, {
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'hypothetical-react-bootstrap/Dropdown';

function UserButton() {
  return (
    <Dropdown>
      <DropdownToggle>
        Actions
      </DropdownToggle>

      <DropdownMenu>
        <DropdownItem href="/change-email">
          Change Email
        </DropdownItem>
        <DropdownItem href="/reset-pwd">
        Reset Password
        </DropdownItem>
        <DropdownItem href="/delete">
        Delete account
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
```

我认为,图书馆倾向于采用复合组件模式的原因是它简化了 `import` 语句。 我们只需要指定一个 `Dropdown` 组件导入, 我们免费获取所有二级组件 ! 不用逐个列出

但当我们考虑成本时,这是一个很小的好处:

- 真让人困惑! 我教书的时候 React 在本地的编码新校区, 令人惊讶的很多学生会 问关于他们在第三方图书馆看到的奇怪语法的问题。
- 我们失去了对捆绑者优化的接触
  
  震树?
  
  .
- 可能存在兼容性问题,比如 Next.js (说明如下)。

进出口关键词是我们在下列领域的主要机制: JS 在模块之间共享代码。 *The whole ecosystem* 是建立在这样的假设上,这就是我们怎么做的!

如果我们要偏离标准的方式去做事情 最好有 *really* 迫使它变得值得。 依我看,减少进口数量不会来 *close* 以平衡天平。

> 问题 Next.js
>
> 如果尝试在下13.4+内部使用复合组件,则会出现一个错误:
>
> 不支持的服务器组件类型 : `undefined`
>
> 之所以出现这种情况,是因为Next有一些特殊的模块代用逻辑,它并不期望组件会有这样的属性. 不幸的是,除了使用所谓的出口“不计算”你的复合部件之外,我还不知道有什么变通办法。
>
> 我们会知道一切 Next.js 和 React 服务器组件在课程后期。
