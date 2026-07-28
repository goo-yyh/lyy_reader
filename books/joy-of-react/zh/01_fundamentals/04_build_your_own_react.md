# 构建一个微型渲染器

亲手实现一个有意简化的渲染器，可以看清 React 元素描述与浏览器最终显示的 DOM 节点之间有什么区别。

练习中的 `render` 函数接收两个输入：

1. 描述单个 DOM 元素的 React 风格元素对象。
2. 用来接收结果的容器 DOM 节点。

它不是 React 的替代品。这个模型刻意只处理一个元素、基本属性和字符串子内容。

## 验收条件

- 创建 `reactElement.type` 指定的 DOM 标签。
- 把 `reactElement.children` 中的字符串作为文本写入节点。
- 支持字符串、数字和布尔 HTML 属性。
- 把 React 中的 `className` 映射为 HTML 的 `class` 属性。
- 把完成的节点追加到给定容器。

实现会用到三个标准 DOM API：

- `document.createElement(tagName)` 创建节点。
- `element.setAttribute(name, value)` 写入属性。
- `container.appendChild(node)` 插入节点。

## 参考实现

```js
function render(reactElement, containerDOMElement) {
  const domElement = document.createElement(
    reactElement.type
  );

  domElement.textContent = reactElement.children;

  for (const [reactName, value] of Object.entries(
    reactElement.props
  )) {
    const htmlName =
      reactName === 'className' ? 'class' : reactName;

    if (typeof value === 'boolean') {
      if (value) {
        domElement.setAttribute(htmlName, '');
      }
      continue;
    }

    if (value !== null && value !== undefined) {
      domElement.setAttribute(htmlName, String(value));
    }
  }

  containerDOMElement.appendChild(domElement);
}
```

`textContent` 会把子内容当作文本，而不会把它解析成 HTML。`disabled` 这类布尔属性由“是否存在”决定：`disabled=""` 表示属性存在，因此控件会被禁用；`disabled={false}` 则应完全省略该属性。

## 这个模型省略了什么

真实的 React DOM 还会完成大量工作：

- 递归渲染嵌套子元素和数组。
- 更新现有树，而不是每次渲染都追加一份重复节点。
- 转换 React 属性名，并处理 DOM property、样式、事件、表单状态、命名空间和安全规则。
- 根据组件类型、key 与渲染树位置保留组件状态。
- 调度并提交更新，同时让应用代码保持声明式。

这个练习仍揭示了最核心的关系：React 元素是 JavaScript 描述；渲染器解释这份描述，并在宿主环境中执行具体操作。

## 有效的练习循环

遇到困难练习时，可以先写一个最小实现，再与参考答案比较，并用自己的话说明差异。失败的尝试只要暴露了具体缺失的概念，就有学习价值。读完解答后关闭它，再凭记忆重建思路；能重新实现，比“看起来理解”更可靠。
