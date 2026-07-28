# 无效

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/03-immutability

视频摘要

- 在这个模块中,我们将处理一些 最令人厌恶的部分 React比如回忆和
  
  使用效果
  
  钩子. 要了解这些臭名昭著的奇特事物 真正有助于对一些 React核心机制!
- 为了帮助这个,我创建了一个互动工具(包含在下面),显示状态如何存储在计算机的内存中,因为我们创建并更新了一些东西.
- 我们有一个单一的状态变量,
  
  用户
  
  它持有一个物体,
  
  {名称: 'Ivy'}
  
  .
- 简单 JS我们可以通过写来更新用户名
  
  用户。 name = 'Ava'
  
  但是,这是一个变异! 我们不应该改变状态 React.
- 内 React我们通过跑步
  
  setUser( { name: 'Ava'}).
  
  .
- 每次我这样做,我创造一个
  
  全新的对象
  
  在电脑记忆中一个独特的位置 我不编辑旧的
  
  {名称: 'Ivy'}
  
  对象,我也不会用新对象替换旧对象。 至少在很短的时间内,两个对象都会存在.
- 每个快照都有自己的
  
  用户
  
  变量,所以我们可以把它看作是两个局部范围
  
  用户
  
  每个变量指向不同的对象。
- 在实践中, JS 垃圾收集器会扫荡旧物,所以我们不必担心填充记忆.
- 内 JavaScript,对象通过引用存储。 我们可以有两个物体
  
  显示
  
  一样,像
  
  {名称: 'Ava'}
  
  和
  
  {名称: 'Ava'}
  
  但是如果我们分开创造它们, 它们就是不同的实体, 就像同样的双胞胎。
- 如果我们有多个状态变量呢? 例如,假设我们也有一个
  
  项目
  
  状态变量,该变量持有数组。
- 当我们创建新的快照时
  
  set 用户 ()
  
  ,更新
  
  用户
  
  对象,我们
  
  重用该
  
  项目
  
  数组
  
  .
- 每个快照将创建一个新的
  
  项目
  
  变量
  
  ,但所有这些变量将指向相同的基础数组。 我们只有1个阵列的内存, 并且每个快照都有它。
- 这很重要,因为它允许 React 以显示状态变量何时实际发生变化。 等我们得知后,我们就会看到这个影响
  
  使用效果
  
  和
  
  使用邮件
  
  /
  
  使用回调
  
  .
- 在下面,你会发现一个沙盒 复制这种视觉。 您可以通过打开devtools和日志来记录所有状态值的值
  
  状态
  
  中选择
  
  乔什-邦德勒
  
  运行任何控制台指令前的 iframe 。

> 视频跳过 。

以下是视频的可视化. 您可以用“ ” 图标将可视化重置为初始状态 。

设定用户状态

设定项目状态

计算机内存

状态

用户:{名称:"Ivy"}

物项: [1]

抓图 # 1

这是录像里的沙盒, 显示它是如何工作的代码:

```html
import React from 'react';

const INITIAL_STATE = { name: 'Ivy' };
window.stateValues = [INITIAL_STATE];

function App() {
  const [user, setUser] = React.useState(
    INITIAL_STATE
  );

  return (
    <>
      <button
        onClick={() => {
          const nextUser = {
            name: generateNewName(),
          };
          
          setUser(nextUser);
          window.stateValues.push(nextUser);
        }}
      >
        Edit name
      </button>

      <div>{JSON.stringify(user, null, 2)}</div>
    </>
  );
}

const NAMES = [
  'Kai',
  'Ivy',
  'Ava',
  'Leo',
  'Ada',
  'Mae',
  'Mia',
  'Anna',
  'Cal',
  'Ram',
  'Sri',
  'Sai',
  'Adi',
  'Jay',
  'Ren',
  'Aoi',
  'Ryo',
];

function generateNewName() {
  return NAMES[
    Math.floor(Math.random() * NAMES.length)
  ];
}

export default App;
```

## 这些快照到底是什么?

在上文的演示中,我展示了作为包含状态片段的卡片出现的“弹弓”。

在此过程中,我使用“snapshot”一词来表示进行渲染的结果。 这是两件事的结合:

1. 渲染时任何道具/状态的具体值
2. 那个 React 从组件返回元素,描述在渲染中计算的UI。

我上面的演示没有显示元素,因为我们专注于状态。

也许值得回顾一下 [“Core React Loop” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/03.01-core-react-loop) 从二号舱开始 我们更深入地探索这个想法!

你也会想知道: 有什么区别 *snapshots* 和 *instances*?

正如我们所学到的 [“Component Instances” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/09-component-instances),组件实例是 JavaScript 用于与某一组件的特定实例有关的一切“真相来源”的物体。 它是在组件挂载时创建的,并且持续到组件卸载.

相形之下,快照不是具体的 JavaScript 对象。 这是一种比较抽象的/调性的概念. 它指的是在某一时刻可获得的数据。

所以,我们可以说, *instance* 持有一个州的真正价值, 但每次该州 *changes*,我们创建一个快照 捕捉 *current value* 该状态变量。

我意识到我在这个课程中向你投下了许多术语:组件,元素,实例,以及快照. 如果这些概念在你脑海里没有完全解决,那就没事了! 我们的目标是逐步建立对我们的理解的信心,因为我们越来越了解 React.

那个 React 文件也可以帮助巩固事物。 检查出来 [“State as a Snapshot”](https://react.dev/learn/state-as-a-snapshot)
