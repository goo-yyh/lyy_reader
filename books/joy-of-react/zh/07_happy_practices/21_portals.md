# 门户

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/09-portals

视频摘要

内 [the last module](https://courses.joshwcomeau.com/joy-of-react/04-component-design/10.01-leveraged-modal),我们看到了无样式的组件库,如 HeadlessUI 提供手动原始像 `Dialog` 解决了我们面临的一系列无障碍挑战(如重点管理)。

这些图书馆还有一件事,如果你不知道, 它真的会触动我们。 这似乎令人困惑, 好像它违反了规则 React.

作为快速提醒,我们做了我们的 `Modal` A组别 `Header` 组件 :

```jsx
function Header() {
  const [isModalOpen, toggleIsModalOpen] = useToggle(false);

  return (
    <header>
      <Modal
        title="Log in"
        isOpen={isModalOpen}
        handleDismiss={() => toggleIsModalOpen(false)}
      >
        <LoginForm />
      </Modal>
      <button onClick={toggleIsModalOpen}>Log in</button>
    </header>
  );
}
```

当我们使用浏览器的devtool进行检查时,Elements paine讲述了一个非常不同的故事:

![Screenshot of Elements pane](../../images/07_happy_practices_21_01_screenshot_of_elements_pane.png)

在那个 [very start of the course](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-hello-react)我们得知 React 应用程序被注入到 a `<div>` 输入 HTML我们看到这样的代码:

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

const container = document.querySelector('#root');
const root = createRoot(container);

root.render(<App />);
```

然而,在元素窗格中,头部无线UI组件是 *not* 一、导 言 `<div id="root">` 是我们申请的 相反,它被传送到一个随机的其他潜水器!

当特指那些本意浮在UI之上的组件,如模式和滴滴以及工具提示,我们经常使用固定或绝对的定位,把它们从流中取出,放在精确的位置上. 不过 CSS 有一些隐含和令人惊讶的依赖关系。

假设我们的应用程序有以下 CSS:

```css
header {
  will-change: transform;
}
```

这个声明似乎无害,但是 *totally breaks* 任何试图使用固定定位的后代!

我们要我们的 `Modal` 要尽可能简单使用组件。 还要担心一个曾祖父母的元素 可以打破模式与单一 CSS 声明并不简单!

幸运的是 React 团队为此问题制定了解决方案: *portals*.

像HeadlessUI,Reach UI,以及Radix Primitives等图书馆都使用"下层门户"来避免这个潜在的问题. 但是,让我们看看我们如何执行它自己, 利用我们的本土 `Modal` 组件。

首先,我们需要在 HTML

```html
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
  </head>
  <body>
    <div id="root"></div>
    <div id="modal-root"></div>
  </body>
</html>
```

这个 `modal-root` 潜水器将是我们模式的容器,在外边 `root` 其它应用程序所用的 div 。

在那个 `Modal.js` 档案,我会做以下调整:

```jsx
import React from 'react';
import { createPortal } from 'react-dom';

import { X as Close } from 'react-feather';
import FocusLock from 'react-focus-lock';
import { RemoveScroll } from 'react-remove-scroll';

import VisuallyHidden from './VisuallyHidden'
import styles from './Modal.module.css';

function Modal({ title, handleDismiss, children }) {
  useEscapeKey(handleDismiss);

  return createPortal(
    <FocusLock returnFocus={true}>
      <RemoveScroll>
        <div className={styles.wrapper}>
          <div
            className={styles.backdrop}
            onClick={handleDismiss}
          />
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <button
              className={styles.closeBtn}
              onClick={handleDismiss}
            >
              <Close />
              <VisuallyHidden>
                Dismiss modal
              </VisuallyHidden>
            </button>
            <h2>{title}</h2>
            {children}
          </div>
        </div>
      </RemoveScroll>
    </FocusLock>,
    document.querySelector('#modal-root')
  );
}
```

我们得到 `createPortal` 从 `react-dom`没有 `react`因为它与 DOM 节点,而 React 库的本意是更加抽象和平台不可知.

这需要两个论点:

- 页:1 React 所需要素
- 一个容器 DOM 节点

我们 React 应用程序将在标准内挂载 `<div id="root">`但模式将安装在这个兄弟会, `<div id="modal-root">`这解决了我们的问题,因为 DOM 由 `Modal` 不再由 DOM 由 `Header`.

当我第一次得知传送门时,我以为它们有点反模式. 失去我们之间的对称感觉很奇怪 React 树和相应的 DOM 树。 但最终,我们 *need* 以某种方法解决这个问题, 允许我们的方式和工具提示和滴滴 以避免被“拖住” CSS 由他们的祖先在 DOM 树。

归根结底,我们不需要合作 `createPortal` 经常这样,但是... *is* 值得知道它是如何工作的,因为我们会使用 大量第三方组件 使用这种技术 under

> 视频跳过 。

通常情况下 React 元素变成 DOM 节点以对称的方式,但正如我们在以上视频中看到的那样,门户网站允许我们"传送"输出 DOM 目标容器的节点。

这里的语法,为方便参考:

```jsx
import { createPortal } from 'react-dom';

function Modal({ children }) {
  return createPortal(
    // The React elements to render:
    <div className="modal">
      {children}
    </div>,
    // The target DOM container to hold the output:
    document.querySelector('#modal-root')
  );
}
```

您还需要编辑 HTML 创建目标容器的文件 :

```html
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
  </head>
  <body>
    <div id="root"></div>
    <div id="modal-root"></div>
  </body>
</html>
```

这是最后的沙盒 从视频:

```html
import React from 'react';

import useToggle from './use-toggle';
import Modal from './Modal';
import LoginForm from './LoginForm';
import styles from './Header.module.css';

function Header() {
  const [isModalOpen, toggleIsModalOpen] = useToggle(false);
  
  return (
    <header className={styles.wrapper}>
      {isModalOpen && (
        <Modal
          title="Log in"
          handleDismiss={() => toggleIsModalOpen(false)}
        >
          <LoginForm />
        </Modal>
      )}
      <button onClick={toggleIsModalOpen}>
        Log in
      </button>
    </header>
  );
}

export default Header;
```

> 文档. querySelector?
>
> 在以上视频中,我使用 `document.querySelector` 选择 `#modal-root` DOM 节点。 这难道不是坏做法吗? React?
>
> 这件事情有点不同 是因为我们正在选择一个 DOM 已存在的节点 *outside of React*编辑 `<div id="modal-root">` 无法创建 。 React我们不能用裁判来抓它
>
> 说到这里 *is* 一种不使用 `document.querySelector`这个话题即将展开

## 躲在引擎盖下

你可能会想知道:这是什么? `createPortal` 函数 *actually do?* 我为什么要还回去?

我也好奇 所以我决定登出它:

```jsx
import React from 'react';
import { createPortal } from 'react-dom';

function Modal({ title, handleDismiss, children }) {
  const portal = createPortal(
    <FocusLock returnFocus={true}>
      {/* All the same stuff inside */}
    </FocusLock>,
    document.querySelector('#modal-root')
  );

  console.log(portal);

  return portal;
}
```

因此,我看到一个像这样的物体:

```json
{
  "$$typeof": Symbol(react.portal),
  "children": {
    "$$typeof": Symbol(react.element),
    "type": {…},
    "key": null,
    "ref": null,
    "props": {…},
  },
  "containerInfo": div#modal-root,
  "key": null,
}
```

在这过程中,我们一直在谈论如何 [React elements are descriptions of part of the UI](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/02-elements)编辑 JSX 我们被编译成 `React.createElement` 调用,这些调用会创建描述对象(“虚拟调用”)。 DOM”).

原来如此 `createPortal` 简直太像了! 它能描述我们想要的门户 React 创建。

这个门户的对象是“围绕”这些要素; `children` 属性包含全部 React 我们要传送的元素。 还有 `containerInfo` 财产是指: DOM 将托管它们的节点 。

换句话说, `createPortal` 函数不 *directly* 做任何这项工作。 它创造了一种描述: React 在渲染过程中使用,让渲染者知道这个应用的片段需要注入不同的容器.
