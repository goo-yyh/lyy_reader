# 问题

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/08.01-prop-drilling

所以,在我们了解背景之前,我们应该谈谈它能解决什么问题。

视频摘要

在这个课程中,我们大部分都是孤立地学习事物,有1-4个组件. 在一个大 React 应用,我们可能有数百甚至数千个组件。 在这种规模下,出现了新的问题。

例如,在这个课程平台上,课程索引页有这样的组件结构:

![Diagram showing how the components are laid out](../../images/05_component_design_17_01_diagram_showing_how_the_components_are_laid_out.svg)

在我的申请中,我有一个 `user` 从服务器中获取的状态对象。 此对象包括当前登录用户所需的全部信息 。

为了实现 `ModuleLessons` 我需要了解当前用户在课程中的进展。 同样,为了实现 `AccountDropdown` 组件,我需要一些关于当前用户的信息。

正如我们所学到的 [Lifting State Up lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/08-lifting-state-up),数据只能下移到 React 应用 狦и惠璶遏 state `AccountDropdown` 页:1 `ModuleLessons` 组件,它需要包含在 `App` 组件。

使用户状态 `ModuleLessons`我需要通过所有的中间组件... `CourseIndexLayout`, `CoursePage`,等编. 麻烦大了!

意思是很多组件会传递数据 而不实际使用它,像消防队:

```jsx
function CourseIndexLayout({ user }) {
  return (
    <CoursePage user={user} />
  );
}
```

除了烦恼的窃听之外,还有第二个问题: **It's hard to maintain.**

假设设计组想出新的UI产品 现在 `ModuleLessons` 住在应用程序的新部分:

![Diagram showing how the components are laid out, with ModuleLessons moving to be below Hero](../../images/05_component_design_17_02_diagram_showing_how_the_components_are_laid_out_with_modulelessons_moving_to_be.svg)

我们可以更新 `Hero` 这样它就能 `ModuleLessons` 然后通过用户,我们可以更新 `CourseModuleBlock` 让它停止渲染 `ModuleLessons`.

这是 **so easy** 忘记更新 `SubRouteWrapper`不过!

我在密码库工作过 几年来,一个组件元素 可能会有15 -16个不同的道具, 而实际上只有一半的道具 *used* 由组件!

它不会引起任何错误或任何东西,但会增加杂乱,使我们的应用看起来比它复杂.

**Context is the solution to this problem.**

环境有点像马里奥的摇摆区; 我们可以从世界一号跳到世界四号,跳过中间的关卡。

![Mario Warp Zone](../../images/05_component_design_17_03_mario_warp_zone.png)

另一种类比:类似快速公交服务. 我们可以在机场上巴士 然后直接到中央航站楼 跳过所有典型的中间站

我们会在未来的课课中了解语法,但想法是,一个组件"提供"状态或其他数据,任何后代都可以接触并拔出该状态/数据.

> 视频跳过 。

> 模板中的组件名称
>
> 在以上视频中,我简短地使用 React 演示课程平台所渲染的一组组件的演示工具. 如果你自己尝试这样做,你会发现组件有短的1或2个字母名称:
>
> ![Screenshot of the React developer tools showing a bunch of components with short names like 'Z' and 'eN'](../../images/05_component_design_17_04_screenshot_of_the_react_developer_tools_showing_a_bunch_of_components_with_short.png)
>
> 当我拍摄这段视频时,我正在运行我的脱衣舞步 *local* 开发服务器。 这意味着 React 正在以“发展”模式运行。 当我部署现场时, React 以“生产”模式运行,构建过程将全部组件名称剥离,以刮去捆绑大小的几字节。
>
> 我们将会更多地了解建筑生产。 [in Module 6](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.03-building).

这是录像里的沙盒 以防你想亲身体验道具钻探

```html
import React from 'react';

import AccountDropdown from './AccountDropdown';
import CourseIndexLayout from './CourseIndexLayout';

function App() {
  const user = useUser();
  
  return (
    <>
      <AccountDropdown user={user} />
      <CourseIndexLayout />
    </>
  );
}

export default App;

function useUser() {
  return {
    email: 'hello@hi.com',
  };
}
```
