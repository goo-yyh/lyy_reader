# 练习

## Sidenote 类型

这个 `Sidenote` 组件支持四种具有不同语义的变体：

> 这是 `type="notice"` 类型
>
> 它是蓝色的！

> 这是 `type="warning"` 类型
>
> 它是黄色的！

> 这是 `type="error"` 类型
>
> 它是红色的！

> 这是 `type="success"` 类型
>
> 它是绿色的！

在这道练习中，我们将更新简化版 `Sidenote` 组件，使它支持新的 `type` prop。组件会根据这个 prop 动态应用 CSS 类。

最终希望得到下面的标记：

```html
<aside class="wrapper notice">
  <h3>This is an informational sidenote.</h3>
</aside>

<aside class="wrapper success">
  <h3>This is a success sidenote!</h3>
</aside>
```

`wrapper` 类包含内边距、边框粗细等共享样式；`notice`、`success` 等 `type` 类则包含背景颜色等类别专属样式。

请使用 CSS Modules 实现这种模式。**所有样式均已提供。** 你的任务是根据 `type` prop 应用正确的类名。

**验收标准：**

- 所有 Sidenote 都应应用 `wrapper` 类。
- `Sidenote` 的 `type` prop 应额外应用一个类，用来改变背景和边框颜色。

> 永远不要只依赖颜色
>
> 这道练习使用颜色区分不同类型，但**仅靠颜色并不充分**，因为色觉障碍用户未必能够分辨这些颜色。真实应用还需要提供第二种指示方式。
>
> 生产版本应当为每种颜色搭配文字标签或图标，例如使用 ⚠ 表示警告。本练习只关注动态类名机制。

**解答：**

为了保持简单，可以让 `type` 的名称（例如 `notice`）与对应的 CSS 类名（例如 `.notice`）完全一致。这样就不需要额外建立类型到类名的映射，可以直接使用原始值。

如果使用普通 CSS，可以通过字符串插值解决：

```js
const className = `wrapper ${type}`;
```

不过这里使用的是 CSS Modules，因此需要从 `styles` 对象中读取这些名称：

```js
import styles from './Sidenote.module.css';

const className = `${styles.wrapper} ${styles[type]}`;
```

务必使用方括号写成 `styles[type]`，而不是 `styles.type`。

**需要理解的一点是：** 对 `className` prop 而言，类名的排列顺序并不重要。下面两个字符串一定会产生相同结果：

```js
const className1 = `${styles.wrapper} ${styles[type]}`;
const className2 = `${styles[type]} ${styles.wrapper}`;
```

真正重要的是这些类在**样式表中的定义顺序**。为了让样式按预期覆盖，`.wrapper` 规则必须写在四种变体规则之前。

这并不是 CSS Modules 的特殊行为，而是 CSS 本身的工作方式。

> 解答代码
>
> ```jsx
> import styles from './Sidenote.module.css';
>
> function Sidenote({ type, title, children }) {
>   const className = `${styles.wrapper} ${styles[type]}`;
>
>   return (
>     <aside className={className}>
>       <h3 className={styles.title}>{title}</h3>
>       <p>{children}</p>
>     </aside>
>   )
> }
> ```

> 什么时候使用方括号？
>
> 前面强调了要写 `styles[type]`，而不是 `styles.type`。两者究竟有什么区别？什么时候使用点号，什么时候使用方括号？
>
> 使用方括号时，我们会创建一个“表达式插槽”。其中可以放入任意 JavaScript 表达式，JavaScript 会先计算这个表达式，再把结果作为属性键。
>
> 先看一个不涉及 CSS Modules 的普通 JavaScript 示例：
>
> ```js
> const messages = {
>   warning: 'Watch out!',
>   error: 'Something went wrong!',
>   success: 'Yay!',
> };
>
> console.log(messages['warning']); // 'Watch out!'
> console.log(messages['success']); // 'Yay!'
> console.log(messages['err' + 'or']); // 'Something went wrong!'
>
> console.log(messages['type']); // undefined
> ```
>
> 前三个示例提供的字符串，都对应 `messages` 对象中的某个键。
>
> 最后一个示例传入的字符串并不是对象中的键，因此结果为 `undefined`。
>
> 现在假设我们有一个 `type` 变量：
>
> ```js
> const type = 'success';
>
> console.log(messages['type']); // undefined
> console.log(messages[type]); // 'Yay!'
> ```
>
> 要成功查找属性，必须先把 `type` 变量解析为它所保存的字符串 `'success'`。
>
> 那么，点号表示法如何工作？
>
> 本质上，下面两组写法分别相同：
>
> ```js
> messages.warning === messages['warning']; // 'Watch out!'
> messages.type === messages['type'];       // undefined
> ```
>
> 使用点号表示法时，属性键是按**字面名称**指定的。
>
> 如果已经知道要查找的确切属性名，点号表示法已经成为事实上的默认写法，因为它需要输入的字符更少。
>
> 但很多时候，我们并不知道确切的键名，因为它保存在变量中：
>
> ```js
> function getMessage(type) {
>   return messages[type];
> }
> ```
>
> `type` 的值是什么？单看这段代码无法确定。虽然可以写下 `console.log(type)` 并运行代码来查看，但变量名 `type` 本身并没有告诉我们实际的属性键。我们需要先解析这个变量。
>
> 方括号允许 JavaScript 解析变量，再使用解析后的值查找属性。这就是两种写法最关键的区别。
