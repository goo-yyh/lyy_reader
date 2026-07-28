# 模块

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/09-modals

几乎每个现代的网络应用都需要一个好的 `<Modal>` 组件。

一个模式是显示消息的窗口内弹出. 有时,它有按钮来确认一个动作,在这种情况下它经常被称为“对话框”。

单击按钮打开示例模式:

如果你觉得很舒服的话 React 和 CSS,这种UI组件似乎并不难。 打开 React 边,我们需要一个 `isOpen` 状态变量和有条件的渲染。 打开 CSS 侧面,一个固定位置的父母,有一个中心的孩子。

**Modals are deceptively tricky, though.** 它们具有复杂的可用性预期和无障碍要求。

## 构建模式

在下面的沙盒里,你得到了一个不完整的 `Modal` 组件。 **Your job is to see how many issues you can find + fix.**

这个是 *open-ended* 运动。 没有接受标准,因为部分挑战在于你能否发现问题.

**Some hints + tips:**

- 随时可以更改任何代码,包括 CSS - 没有什么是石块!
- 您可以安装 + 使用 NPM 依赖性,如果你想的话。 单击“
  
  打开此游乐场的图标 CodeSandbox,可以在这里安装 NPM 软件包。
- 不知道从哪里开始?
  
  尝试使用模式而不碰鼠标/轨迹板,或者检查
  
  WAI-ARIA 模式/对话准则
  
  .
- 如果你愿意的话,你可以直接跳到下面的视频, 在那里我们将走过各种问题以及如何解决它们。

好吧,让我们挖这个!

视频摘要

几年前,我们... [Ryan Florence](https://twitter.com/ryanflorence) (联合创作者) React 路由器,Remix,Reach UI)提供一个会议演讲,叫做: [The Curse of React](https://www.youtube.com/watch?v=orq9XnHGTgQ).

他谈话的核心思想是 一旦你适应了 React感觉有点像超级力量 像模式一样的建筑组件 感觉比它容易得多 早在jQuery时代 许多开发者选择自己从头到尾执行这些东西,而不是到达一个库。

问题是,我们过去依赖的图书馆 为我们做了很多事情, 我们甚至不知道, 关键的可用性和无障碍性。

上面我们看到的模式对鼠标用户来说相当有效,但对于使用键盘或屏幕读取器的人来说,它灾难性的失败. 我们要做很多工作来做一些可以认为可以做好生产准备的工作。

以下是我们在视频中谈到的问题:

- 通过改变键盘,可以将模式的关闭按钮与键盘集中
  
  <div>
  
  改为:
  
  <button>
  
  (并删除一些默认按钮样式).
- 打开模式时自动聚焦关闭按钮
- 在模式关闭时将焦点重新放在最后重点要素上
- 在模式内锁定焦点, 而模式是打开的
- 在打开模式时禁用滚动条
- 用鼠标单击覆盖应关闭模式
- 击中“ 逃逸” 键应关闭模式
- 使用屏幕阅读器的民众应该意识到他们在一个对话框中,有一个标题.
- 使用屏幕阅读器的民众应该意识到,关闭按钮会排除模式,并带有一些遮蔽视觉的文字.

(您可以看到下面的最终代码,或者观看视频,看看我如何单独处理每个问题).

这是很多东西,说实话 **I might've even missed some things.** 可以说我有中级无障碍技能/知识. 找对地方太难了 在接下来的教训中,我们将看到注重无障碍的图书馆如何帮助我们。

虽然如此,我确实认为应该有从头解决这类问题的技能。 并不是所有的问题都可以用一个图书馆来解决,它真的帮助人们知道如何从零开始建造这样的东西.

> 视频跳过 。

在以上影片中, [“The Curse of React”](https://www.youtube.com/watch?v=orq9XnHGTgQ).

下面是视频中我们最后的执行:

```html
import React from 'react';

import useToggle from './use-toggle';
import Modal from './Modal';

function App() {
  const [isModalOpen, toggleIsModalOpen] = useToggle(false);
  return (
    <>
      {isModalOpen && (
        <Modal
          title="Hello world"
          handleDismiss={toggleIsModalOpen}
        >
          This is an example modal! It includes <a href="">several</a> <a href="">different</a> <a href="">links</a>.
        </Modal>
      )}
      <button onClick={toggleIsModalOpen}>
        Toggle modal
      </button>
      
      <p>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
      </p>
      <p>
        It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
      </p>
      <p>
        <a href="https://www.lipsum.com/">Read more on lipsum.com</a>.
      </p>
    </>
  )
}

export default App;
```

> 防止默认行为
>
> 我拍这部影片时没有考虑过一件事, 例如,如果用户在桌面 Safari 中处于全屏模式,“ 逃逸” 将会将他们弹回普通窗口( 感谢提醒, Neil!) 。 还可以解除浏览器通知。
>
> 为了保证我们的“逃逸”密钥不会在浏览器层面触发任何东西, `event.preventDefault()` 到上面的操场。

> 利用焦点锁定组件
>
> 上面的视频中,我们看到 `<FocusLock>` 构成部分 `react-focus-lock` 库将阻止用户在模式之外聚焦元素。
>
> 结果,这个组成部分也能解决我们所有与焦点有关的问题!
>
> - 它会自动聚焦第一个互动的孩子, 当组件挂载, 所以我们不需要手动呼叫
>
>   重点( )
>
>   在关闭按钮。
> - 路过
>
>   返回焦点
>
>   ,此组件将自动恢复焦点,所以我们不需要跟踪
>
>   文档。活动元素
>
>   我们自己
>
> 我们的代码可以通过这个库来简化:
>
> ```diff
> function Modal({ title, handleDismiss, children }) {
> - const closeBtnRef = React.useRef();
> -
> - React.useEffect(() => {
> -   const currentlyFocusedElem = document.activeElement;
> -
> -   closeBtnRef.current.focus();
> -
> -   return () => {
> -     currentlyFocusedElem?.focus();
> -   };
> - }, []);
> -
>   React.useEffect(() => {
>     function handleKeyDown(event) {
>       if (event.code === 'Escape') {
>         handleDismiss();
>       }
>     }
>
>     window.addEventListener('keydown', handleKeyDown);
>
>     return () => {
>       window.removeEventListener('keydown', handleKeyDown);
>     };
>   }, [handleDismiss]);
>
>   return (
> -   <FocusLock>
> +   <FocusLock returnFocus={true}>
>       <RemoveScroll>
>         <div className={styles.wrapper}>
>           <div
>             className={styles.backdrop}
>             onClick={handleDismiss}
>           />
>           <div
>             className={styles.dialog}
>             role="dialog"
>             aria-modal="true"
>             aria-label={title}
>           >
>             <button
> -             ref={closeBtnRef}
>               className={styles.closeBtn}
>               onClick={handleDismiss}
>             >
>               <Close />
>               <VisuallyHidden>
>                 Dismiss modal
>               </VisuallyHidden>
>             </button>
>             {children}
>           </div>
>         </div>
>       </RemoveScroll>
>     </FocusLock>
>   );
> }
> ```
>
> (这个观点被称为“diff”,它显示与前一个版本相比代码是如何变化的. 从 - 开始的行被删除,而从 + 开始的行被添加。 )
>
> **To be clear, I don't think it was a waste of time for us to solve this problem manually.** 知道如何管理焦点 是一种非常实用的技巧 React 开发者! 图书馆在每一个案件中都帮不了我们
>
> 但是,如果他们 *can* 使用,一般依靠它们是一个好主意.
