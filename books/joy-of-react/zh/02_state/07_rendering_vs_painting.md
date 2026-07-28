# 渲染与绘制

3D 场景可以帮助理解 “render（渲染）” 这个词。先看这台复杂机器：

![一台带有按钮、滑杆、摇杆、DJ 设备、闪电球和烤面包机等部件的复杂机器](../../images/02_state_07_01_3d_illustration_showing_a_very_complicated_machine_with_buttons_sliders_joystick.png)

这类场景可以在 [Blender](https://www.blender.org/) 等 3D 建模软件中编辑：

![同一台复杂机器在 3D 建模软件中的画面](../../images/02_state_07_02_screenshot_showing_the_same_complex_machine_in_3d_modelling_software.png)

在 Blender 中，“渲染”是把场景中的模型、材质、灯光等原始输入处理成最终图像。

这个词在很多 Web 框架中也有类似含义。例如在 Express 中，请求处理器可以渲染 HTML 模板，并把最终文档发送给客户端：

```js
app.get('/user/profile', (req, res) => {
  const user = database.get(req.query.userId);

  // Generate the final HTML file and send it to the client:
  return res.render('profile', { name: user.name });
});
```

**但 React 中的“渲染”含义稍有不同。** 混淆渲染、DOM 更新与浏览器绘制，是许多 React 误解的来源。

假设有下面的组件：

```jsx
function AgeLimit({ age }) {
  if (age < 18) {
    return (
      <p>You're not old enough!</p>
    );
  }

  return (
    <p>Hello, adult!</p>
  );
}
```

`AgeLimit` 检查 `age` prop，并返回两个段落之一。

现在假设组件重新渲染，前后两次快照如下：

```js
age: 16

{
  type: 'p',
  key: null,
  props: {
    children: "You're not old enough!",
  },
}
```

```js
age: 17

{
  type: 'p',
  key: null,
  props: {
    children: "You're not old enough!",
  },
}
```

两次 `age` 都小于 18，因此组件生成的界面完全相同，React 无需修改 DOM。

所以，“组件重新渲染”并不必然表示 DOM 会发生变化。它只表示 React 会再次调用组件，根据最新 prop 和 state 生成快照，再检查是否存在差异。只有发现差异时，React 才需要提交针对性的 DOM 更新。

React 修改 DOM 后，浏览器会判断需要完成哪些渲染管线工作。根据变化类型，它可能重新计算样式、执行布局、绘制新像素，或只合成已有图层。一次 DOM 修改并不表示这些阶段一定全部执行。

可以把流程概括为：

- **重新渲染**：React 再次执行组件，生成新的界面快照，并进入协调过程。
- 如果新旧快照不同，React 会提交必要的 DOM 变更，让 DOM 与最新快照一致。
- DOM 变化后，浏览器只执行该变化所需的样式、布局、绘制或合成工作。
- 并非所有重新渲染都会带来 DOM 变更，也并非所有 DOM 变更都需要绘制。

需要特别避免一种误解：重新渲染**不等于**丢弃当前界面并从头重建。

React 会尽量复用已有 DOM 节点，只提交快照之间的最小差异，从而减少昂贵的浏览器布局与绘制工作。

> 延伸阅读
>
> React 官方文档的 [Render and Commit](https://react.dev/learn/render-and-commit) 对这套流程有更深入的说明。
