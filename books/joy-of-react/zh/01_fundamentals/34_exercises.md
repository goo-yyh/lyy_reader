# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09.02-styling-exercises

## 副说明类型

在这个课程平台上,我拥有四个不同的“类型”的边注组件,这取决于所发生的情况:

> 这是类型=“通知”
>
> 是蓝色的!

> 这是类型=“警告”
>
> 是黄色的!

> 此类型为“ 错误 ”
>
> 是红色的!

> 这是类型=“成功”
>
> 这是绿色的!

在这项工作中,我们将更新简化的 " 边注 " 部分,以支持新的 `type` 螺旋桨。 此道具将用于应用动态 CSS 课。

这就是我们想要的标记:

```html
<aside class="wrapper notice">
  <h3>This is an informational sidenote.</h3>
</aside>

<aside class="wrapper success">
  <h3>This is a success sidenote!</h3>
</aside>
```

那个 `wrapper` 类包含"共享"的样式,诸如粘贴量,或者边框的厚度. 那个 `type` 类 `notice` 和 `success` 包含特定类别样式(如背景颜色)。

在此练习中,您将使用 CSS Modules. **All of the styles have been provided.** 您的任务是根据 `type` 螺旋桨。

**Acceptance Criteria:**

- 所有旁注应该有
  
  包装
  
  应用类。
- 那个
  
  类型
  
  属性应应用额外的类,从而改变背景和边框的颜色。

> 永远不要只靠颜色
>
> 在这个练习中,我们使用颜色来区分不同的类型. **This is insufficient,** 因为色盲的人不能总是区分颜色 在真正的应用中,我们想要一个次要指标.
>
> 我使用不同的图标, 我们在这个练习中跳过它,以使事情的焦点放在手头的教训上.

**Solution:**

视频摘要

为了让事情简单一些 我喜欢把事情的结构化 这样的名字 `type` (例如,“通知”)与相应的 CSS 类(例如: `.notice`). 这样,我不必把类型映射到某个特定阶层,我可以使用原始值.

纯洁 CSS 上下文,我们可以用字符串插值来解决,像这样:

```js
const className = `wrapper ${type}`;
```

因为我们在用 CSS Modules但我们得把这些名字读掉 `styles` 对象 :

```js
import styles from './Sidenote.module.css';

const className = `${styles.wrapper} ${styles[type]}`;
```

确保使用方括号表示 `styles[type]` 没有 `styles.type`.

**Important thing to realize:** 班级的顺序不重要 `className` 螺旋桨。 这两个字符串总是会产生相同的结果:

```js
const className1 = `${styles.wrapper} ${styles[type]}`;
const className2 = `${styles[type]} ${styles.wrapper}`;
```

关键是秩序 **definitions in the stylesheet.** 那个 `.wrapper` 规则必须高于4个变体,才能按正确的顺序应用样式。

这不是一个奇怪的“CSS Modules事情是这样的 CSS.

> 视频跳过 。

> 解决方案代码
>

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

> 何时使用方括号?
>
> 在以上视频中,我提到我们需要确保写作 `styles[type]` 没有 `styles.type`但到底有什么区别? 我们何时使用圆点,何时使用方括号?
>

>
> 当我们使用方括号时,我们创建一个“表达槽”。 我们可以放任何 JS 我们想要的表达, 它会解决 表达键。
>
> 让我们看看一个例子,用简单的 JS (无) CSS 模块 :
>
> ```js
> const messages = {
>   warning: 'Watch out!',
>   error: 'Something went wrong!',
>   success: 'Yay!',
> };
>
> console.log(messages['warning']); // 'Watch out!'
> console.log(messages['success']); // 'Yay'
> console.log(messages['err' + 'or']); // 'Something went wrong!'
>
> console.log(messages['type']); // undefined
> ```
>
> 在前3个例子中,我们提供了一个字符串,该字符串对应了其中的一个键。 `messages` 对象。
>
> 在最后一个例子中,我们通过一个字符串 *isn't* 钥匙,我们最后 `undefined`.
>
> 现在,让我们假设我们有一个 `type` 变量 :
>
> ```js
> const type = 'success';
>
> console.log(messages['type']); // undefined
> console.log(messages[type]); // 'Yay!'
> ```
>
> 我们需要 `type` 变量将解决到其字符串, `'success'`,以便搜索成功。
>
> 好吧,那点名怎么用?
>
> 基本上,这两个形式因素相同:
>
> ```js
> messages.warning === messages['warning']; // 'Watch out!'
> messages.type === messages['type'];       // undefined
> ```
>
> 当我们使用点标记时,我们会指定关键 *literally*.
>
> 点评已经成为实际办事方式 *if* 我们知道我们要查的钥匙的确切名称 越打越少了 额...
>
> 但是,我们经常 *don't* 确切的钥匙,它被一个变量包裹着:
>
> ```js
> function getMessage(type) {
>   return messages[type];
> }
> ```
>
> 什么是价值 `type`我们不知道! 我们可以通过写作找到 `console.log(type)` 并运行代码, 但我们无法分辨 从看代码单独。 我们需要 *resolve* 变量,因为变量本身(`type`没有告诉我们任何事情。
>
> 方括号使我们能够解决变量。 而此大差别.
