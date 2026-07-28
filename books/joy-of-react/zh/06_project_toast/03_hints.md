# 提示

Source: https://courses.joshwcomeau.com/joy-of-react/project-toast/03-hints

如我先前所述, **this is a tough project.** README告诉你最后的结果是什么(通过“接受标准”),但它没有为实现目标提供逐步的指示。

此页面包含每次练习的提示, 帮助弥合差距 。 他们是为了帮你解脱

如果你在读到提示后仍不确定如何进行某项运动,请检查 [solution video](https://courses.joshwcomeau.com/joy-of-react/project-toast/05-solution)我会告诉你我是如何解决问题的

## 作业1:将表格控制线连接起来

> 国家要求
>
> 您需要使用 `useState` 钩:一个 `message`,并有一个用于 `variant`.

> 变形阴影
>
> 为了生成每个变体的无线电按钮,我们想在地图上 `VARIANT_OPTIONS` 数组。
>
> 如果你不小心,你就会遇到命名碰撞,这会造成很多问题。
>
> 举个例子:
>

>
> ```jsx
> const [variant, setVariant] = React.useState();
>
> // Further down:
> {VARIANT_OPTIONS.map((variant) => {
>   return (
>     <label>
>       <input
>         type="radio"
>       />
>       {variant}
>     </label>
>   );
> })}
> ```
>
> **The problem is that we're re-using the name `variant`.** 这都是指国铁钩 *and* 地图参数。
>
> 这被称为“阴影”,我认为应不惜一切代价避免。 它会导致许多混乱,并阻止我们访问外变量的价值.
>
> 具体来说,这里的问题是,我们不能再进入 `variant` 州钩值. 这会造成一个问题 当我们尝试数据 与这些无线电按钮。
>
> 相反,您可以命名参数 `option`:
>
> ```jsx
> {VARIANT_OPTIONS.map((option) => {
>   return (
>     <label>
>       <input
>         type="radio"
>       />
>       {option}
>     </label>
>   );
> })}
> ```

> 数据绑定的无线电按钮
>
> 在这个练习中,你需要电线 几个无线电按钮 由相同的控制 `variant` 状态变量。
>
> 以下是您可以使用的结构:
>

>
> ```jsx
> {VARIANT_OPTIONS.map((option) => {
>   const id = `variant-${option}`;
>
>   return (
>     <label key={id} htmlFor={id}>
>       <input
>         id={id}
>         type="radio"
>         name="variant"
>         value={option}
>         checked={option === variant}
>         onChange={(event) => {
>           setVariant(event.target.value);
>         }}
>       />
>       {option}
>     </label>
>   );
> })}
> ```
>
> 有关这些东西的更多信息,请查看 [“Input Cheatsheet”](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet#radio-buttons) 从模块2。

## 演习2:可活化土司预览

> Toast API 结构
>
> 我们想通过两点状态到我们 `Toast` 组件 : `message` 和 `variant`.
>
> 一种选择是将两者都“照旧”:
>
> ```jsx
> <Toast
>   message={message}
>   variant={variant}
> />
> ```
>
> 对我来说,这感觉有点古怪。 我更喜欢利用 `children` 道具 :
>
> ```jsx
> <Toast variant={variant}>
>   {message}
> </Toast>
> ```
>
> 老实说 两种选择都很好 归根结底是个人偏好 但我想提到这一点,因为这个页面上的其他提示会显示这个结构正在被使用.

> 应用正确的分类
>
> 假设我们加一个 `variant` 敬酒部分的道具:
>
> ```jsx
> function Toast({ variant, children }) {
>   return (
>     <div className={`${styles.toast} ${styles.notice}`}>
>       {/* Omitted content */}
>     </div>
>   );
> }
> ```
>
> 我们的目标是应用 CSS 类基于变体. 默认, 这个 `<div>` 已经 `styles.notice`但我们想成功 *dynamic*.
>

>
> 你可能已经尝试这样做:
>
> ```jsx
> <div className={`${styles.toast} ${styles.variant}`}>
> ```
>
> 不幸的是,这行不通,因为它把“变种”一词当作串。 如果我们要它 *resolve the variable*,我们需要使用方括号:
>
> ```jsx
> <div className={`${styles.toast} ${styles[variant]}`}>
> ```
>
> 报告讨论了这一区别。 [Styling exercises lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09.02-styling-exercises#when-to-use-square-brackets).

> 动态选择正确的图标
>
> 在我们的成分中,我们这个对象 包含不同的 React 组件 :
>
> ```jsx
> const ICONS_BY_VARIANT = {
>   notice: Info,
>   warning: AlertTriangle,
>   success: CheckCircle,
>   error: AlertOctagon,
> };
> ```
>
> 在那个 [“Slots” exercises](https://courses.joshwcomeau.com/joy-of-react/04-component-design/07.01-slots-exercises)我们建了一个 `IconButton` 处理类似问题的组成部分。 这里有几个有效的解决办法,但我更喜欢“硬目标”中所讨论的办法。
>
> 看起来是这样的:
>

>
> ```jsx
> function Toast({ variant, children }) {
>   const Icon = ICONS_BY_VARIANT[variant];
>
>   return (
>     <div className={`${styles.toast} ${styles[variant]}`}>
>       <div className={styles.iconContainer}>
>         <Icon size={24} />
>       </div>
>     </div>
>   );
> }
> ```
>
> 我们正在使用 `variant` 用于查找 `ICONS_BY_VARIANT` 对象,然后将其分配给变量, `Icon`.
>
> 然后,我们让 `Icon` 变量仿佛是一个组件!
>
> 脑电图的应用方式 JSX 已编译。 我认为,它将有助于看到“草, JS“版本:
>
> ```jsx
> const Icon = ICONS_BY_VARIANT[variant];
>
> // This JSX:
> <Icon size={24} />
>
> // Turns into this JS:
> React.createElement(Icon, { size: 24 })
> ```
>
> 详情请查看 [“Restricting Control” solution video](https://courses.joshwcomeau.com/joy-of-react/04-component-design/07.01-slots-exercises#stretch-goal-restricting-control).

> 展示和隐藏祝酒词
>
> 为了展示/隐藏吐司,我们需要一个新的状态变量! 此变量应持有布尔值 :
>
> - 单击“ Pop Toast!” 按钮应设置为
>
>   真实
>
>   .
> - 单击“×”按钮应设置为
>
>   虚假
>
>   .
>
> 你需要通过一个新的道具 `<Toast>` 元素,类似的东西 `handleDismiss`,将状态更改为 `false` 当单击“×”按钮时。

## 演习3:吐司架

**NOTE: This is a really challenging exercise.** 你也许想直接跳到 [solution video](https://courses.joshwcomeau.com/joy-of-react/project-toast/05-solution#exercise-3-toast-shelf) 如果你觉得不堪重负 不知如何继续

> 新国家结构
>
> 从根本上讲,我们在这个练习中需要做的是,为国家如何通过应用提出一个新的模式。
>

>
> 而不是有一个布尔值 显示/hides的祝酒,我们需要一个 *array* 物体。 每个物体都对应一个土司:
>
> ```jsx
> const [toasts, setToasts] = React.useState([
>   {
>     message: 'Something went wrong!',
>     variant: 'error'
>   },
>   {
>     message: '17 photos uploaded',
>     variant: 'success'
>   },
> ]);
> ```
>
> 以前,我们 `ToastPlayground` 只是一个祝酒词的"现场预览" 土司与文本区/无线电按钮的状态相同. 但是,这行不通 当我们有多个敬酒!
>
> 因此,现在,当点击“Pop Toast!”按钮时,我们要 *transfer over* 那一点状态。 那个 `message` 和 `variant` ,该对象将添加到 `toasts` 数组。
>
> 从结构上来说,这类似于 [“Shopping List” exercise](https://courses.joshwcomeau.com/joy-of-react/02-state/08.01-lift-exercises#shopping-list)“转移”状态。 我们还看到一个例子 [Exercise 2 of the Wordle project](https://courses.joshwcomeau.com/joy-of-react/project-wordle/06-solution#exercise-2-keeping-track-of-guesses).

> 在 ToastShelf 中显示土司
>
> 那个 `ToastShelf.js` 文件带有一些示例代码, 基本上是一个占位符, 显示两个 `<Toast>` 要素:
>
> ```jsx
> function ToastShelf() {
>   return (
>     <ol className={styles.wrapper}>
>       <li className={styles.toastWrapper}>
>         <Toast variant="notice">Example notice toast</Toast>
>       </li>
>       <li className={styles.toastWrapper}>
>         <Toast variant="error">Example error toast</Toast>
>       </li>
>     </ol>
>   );
> }
> ```
>
> 为了显示我们的新数据,我们需要增加一个新的 `toasts` 道具,并在内部的数组上映射:
>
> ```jsx
> function ToastShelf({ toasts }) {
>   return (
>     <ol className={styles.wrapper}>
>       {toasts.map(toast => (
>         <li className={styles.toastWrapper}>
>           <Toast variant={toast.variant}>
>             {toast.message}
>           </Toast>
>         </li>
>       ))}
>     </ol>
>   );
> }
> ```

> 在添加新吐司时避免突变
>
> 在这一演练中,我们正在与一个复杂的状态变量,即: `toasts`.
>
> 内 React我们不允许改变状态 这意味着我们不允许这样做:
>
> ```js
> const [toasts, setToasts] = React.useState([]);
>
> toasts.push({
>   message: 'A new toast!',
>   variant: 'error',
> });
> ```
>
> 相反,我们需要使用 *immutable updates*.
>
> 我是这样对付的:
>

>
> ```js
> const nextToasts = [
>   ...toasts,
>   {
>     message,
>     variant,
>   },
> ];
>
> setToasts(nextToasts);
> ```
>
> 首先,我们克隆 现有的阵列与 [spread syntax 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread)。然后,我们再添加一个新的对象。 最后,我们把这个阵列设置为状态.

> 独具特色的土司
>
> 我们需要一个方法 独特的识别每个祝酒词。 这样做有两个原因:
>
> 1. 我们需要一个
>
>   键
>
>   价值,当我们地图 在土司。
> 2. 拒绝敬酒时,需要明确删除哪个.
>

>
> 在创建新的土司时,我们可以生成一个随机的ID. 是这样的,用这个 `randomUUID` 方法 :
>
> ```js
> const nextToasts = [
>   ...toasts,
>   {
>     id: crypto.randomUUID(),
>     message,
>     variant,
>   },
> ];
>
> setToasts(nextToasts);
> ```

> 吐司时避免变异
>
> 就像我们看到的产生新的土司, 我们也不能改变阵列 当 *dismissing* 祝酒词
>
> 我是这样对付的:
>

>
> ```js
> const nextToasts = toasts.filter((toast) => {
>   return toast.id !== id;
> });
>
> setToasts(nextToasts);
> ```
>
> 假设我们的祝酒词 `id` 道具(上文讨论),我们可以使用 `filter` 创建一个包含所有土司的全新的阵列 *except* 我们想删除的那个 当我们设置新阵列时 `setToasts`联合调查组会重新投降 解散的土司会从 DOM.
>
> 检查一下初级课 [Array Iteration Methods 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08-array-iteration-methods) 关于更多信息 `filter`.

> 切换到窗体
>
> 在旧的“实时预览”模式中,我们不需要使用表格,因为没有“提交”程序。 甚至“Pop Toast!”按钮也被用来切换一个单一的状态。
>
> 然而,在新模式中,它更像是一种传统形式。 所以,我们学到 [“The onClick Parable”](https://courses.joshwcomeau.com/joy-of-react/02-state/04.02-on-click-parable)我们应该用表格!
>
> 你会想切换一个 `<div>` 要使用窗体的标记。 它应该有一个 `onSubmit` 属性可以引用我们的功能来创建祝酒词。 不应该有 `onClick` 继续按键
>
> 一定要打电话 `event.preventDefault` 以禁用默认的表单提交行为。

## 行动4:背景

> 供应商组件
>
> 这项工作的基本结构直接取自 [“Provider Components” lesson](https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.04-provider-component)检讨这个教训应该对这个练习很有帮助!
>
> 以下是应用到这个应用程序的基本结构:
>

>
> ```jsx
> import React from 'react';
>
> export const ToastContext = React.createContext();
>
> function ToastProvider({ children }) {
>   const [toasts, setToasts] = React.useState([]);
>
>   return (
>     <ToastContext.Provider value={{ toasts }}>
>       {children}
>     </ToastContext.Provider>
>   );
> }
>
> export default ToastProvider;
> ```
>
> 然后我们就可以把这里围起来 `App` 组件 :
>
> ```jsx
> import React from 'react';
>
> import ToastProvider from '../ToastProvider';
> import ToastPlayground from '../ToastPlayground';
> import Footer from '../Footer';
>
> function App() {
>   return (
>     <ToastProvider>
>       <ToastPlayground />
>       <Footer />
>     </ToastProvider>
>   );
> }
>
> export default App;
> ```

> 吐司断章取义
>
> 在此之前, `toasts` 居住状态 `ToastPlayground`我们把它传给了 `ToastShelf`上面写着:
>
> 有了提供者部分,我们可以从上下文中抽出:
>

>
> ```jsx
> import React from 'react';
>
> import { ToastContext } from '../ToastProvider';
> import Toast from '../Toast';
> import styles from './ToastShelf.module.css';
>
> function ToastShelf() {
>   const { toasts } = React.useContext(ToastContext);
>
>   return (
>     <ol className={styles.wrapper}>
>       {/* Unchanged */}
>     </ol>
>   );
> }
>
> export default ToastShelf;
> ```

> 通过上下文传递行动
>
> 我们需要修改 `toasts` 状态有两种:
>
> - 内部
>
>   土司铺设
>
>   ,当增加一个新的祝酒词。
> - 内部
>
>   敬酒
>
>   当吐司被撤职时
>

>
> 现在,我们 *could* 通过 `setToasts` 通过上下文函数:
>
> ```jsx
> function ToastProvider({ children }) {
>   const [toasts, setToasts] = React.useState([]);
>
>   return (
>     <ToastContext.Provider
>       value={{
>         toasts,
>         setToasts
>       }}
>     >
>       {children}
>     </ToastContext.Provider>
>   );
> }
>
> export default ToastProvider;
> ```
>
> 老实说 我不喜欢这样
>
> 这太控制孩子们了。 它迫使消费者做更多的工作。
>
> 相反,我宁愿通过上下文来创造共同的“行动”:
>
> ```jsx
> function ToastProvider({ children }) {
>   const [toasts, setToasts] = React.useState([]);
>
>   function createToast(message, variant) {
>     const nextToasts = [
>       ...toasts,
>       {
>         id: crypto.randomUUID(),
>         message,
>         variant,
>       },
>     ];
>
>     setToasts(nextToasts);
>   }
>
>   function dismissToast(id) {
>     const nextToasts = toasts.filter((toast) => {
>       return toast.id !== id;
>     });
>     setToasts(nextToasts);
>   }
>
>   return (
>     <ToastContext.Provider
>       value={{
>         toasts,
>         createToast,
>         dismissToast,
>       }}
>     >
>       {children}
>     </ToastContext.Provider>
>   );
> }
>
> export default ToastProvider;
> ```
>
> 那个 `ToastPlayground` 组件可以提取 `createToast` 函数,并在用户提交窗体时引用。
>
> 还有 `Toast` 组件可以提取 `dismissToast` 函数,而不是通过道具接收函数。

## 练习5:键盘和屏幕阅读器支持

> 键盘快捷键
>
> 我们希望能够按下"逃逸"的键,使所有的土司都无法使用.
>
> 为了成功,我们需要开始订阅。 这一技术在以下文件中作了描述: [“Running on Mount” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount) (并更深入地说明 [“Cleanup” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.06-cleanup)).
>
> 这个项目是这样的:
>

>
> ```jsx
> React.useEffect(() => {
>   function handleKeyDown(event) {
>     if (event.code === 'Escape') {
>       setToasts([]);
>     }
>   }
>
>   window.addEventListener('keydown', handleKeyDown);
>
>   return () => {
>     window.removeEventListener('keydown', handleKeyDown);
>   };
> }, []);
> ```
>
> 我把密码放进去了 `ToastProvider`我想把这个功能和土司"捆绑" 但你也可以这样 `ToastShelf` (并揭露新的 `dismissAllToasts` 函数)。

正如在读取器中所提到的, 我意识到我已经将所有为屏幕阅读器指定的标记更改都蒙蔽了。 我们深入讨论 [the solution video](https://courses.joshwcomeau.com/joy-of-react/project-toast/05-solution#exercise-5-keyboard-and-screen-reader-support).
