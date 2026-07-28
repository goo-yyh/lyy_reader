# 绘画

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/03.02-rendering-vs-painting

因此,在这个课程中,每个模块都从自定义的3D插图开始. 你可能记得看到这个复杂的机器 [from the initial lesson in this module](https://courses.joshwcomeau.com/joy-of-react/02-state).

![3D illustration showing a very complicated machine with buttons, sliders, joysticks, DJ gear, lightning balls, a toaster, and more](../../images/02_state_07_01_3d_illustration_showing_a_very_complicated_machine_with_buttons_sliders_joystick.png)

我用三维建模软件制作这些插图 [Blender](https://www.blender.org/):

![Screenshot showing the same complex machine in 3D modelling software](../../images/02_state_07_02_screenshot_showing_the_same_complex_machine_in_3d_modelling_software.png)

在布兰德,我可以 *render* 我创建最终图像的项目:

(这个录音加速了150x,实际上没有那么快!)

“放弃”一词一般是指这种东西:我们正在采用某种未经加工的原始输入,并产生最后的即时使用产出。

即使在网络框架中,这个定义也相当一致. 例如,在 " Express " 中,一项请求在我们提供 HTML 模板 :

```js
app.get('/user/profile', (req, res) => {
  const user = database.get(req.query.userId);

  // Generate the final HTML file and send it to the client:
  return res.render('profile', { name: user.name });
});
```

**In React, however, the term “render” means something slightly different.** 我觉得 *so much confusion* 输入 React 源于这种误解。

举个例子 假设我有以下部分:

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

我们 `AgeLimit` 组件检查 a `age` 道具并返回两个段落中的一个。

现在,让我们假设我们重置这个组件, 并结束以下的前后两对快照:

```js
age: 16

{
  type: 'p',
  key: null,
  ref: null,
  props: {},
  children: "You're not old enough!",
}
```

```js
age: 17

{
  type: 'p',
  key: null,
  ref: null,
  props: {},
  children: "You're not old enough!",
}
```

在这两种情况下, `age` 不到18岁,所以我们结束了 **the exact same UI**因此, *no DOM mutation happens at all.*

因此,当我们谈论“重新交付”一个组件时,我们不是 *necessarily* 说一切都会改变 DOM我们说的是 React 将检查是否有什么变化。 *If* React 显示快照的区别,它需要更新 DOM,但它将是一个精确的目标最小的变化。

何时 React *does* 更改其中的一部分 DOM,浏览器需要 *re-paint*。重绘是屏幕上的像素重新绘制时,因为其中的一部分 DOM 被变异。 这是浏览器在本地完成的 DOM 已编辑为 JavaScript (是否通过 React,角,j 查询,香草 JS,任何东西。

总结如下:

- 页:1
  
  重新放弃
  
  是一个 React (a) 确定需要改变什么的流程(AKA.“和解”,即即时偏差游戏)。
- 若为
  
  两个镜头之间有些变化 React 将“承诺”这些修改,通过编辑 DOM,使其符合最新的快照。
- 无论何时 DOM 节点已编辑, 浏览器会
  
  重新绘画
  
  ,重新绘制相关的像素,以使用户看到正确的UI。
- 并非所有的重击都要求重击!
  
  如果快照之间没有任何变化 React 不会编辑任何 DOM 节点,不会被重新涂抹。

关键是当我们谈论“重新投降”时, **not** 说我们应该丢掉目前的UI 从头开始重建一切

React 尝试将重新绘画保持在最小,因为重新绘画的速度很慢. 而不是产生一堆新的 DOM 从头到尾的节点(很多绘画),它能分辨出快照之间有什么变化,并且用外科手术精度来做所需的扭矩.

> 额外资源
>
> 官员 React 文件在其新文章中深入阐述了这一专题, [Render and Commit](https://react.dev/learn/render-and-commit).
