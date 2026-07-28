# 使用密码钩

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/01-use-id

视频摘要

- 一个核心想法与 React 组件是
  
  可重复使用
  
  我们应能够使多个类似任何部件的情况不发生任何爆炸。
- 然而,网站平台的某些方面并不是在铭记可重复性的情况下构建的. 举例来说,
  
  编号
  
  属性必须是全球独有的! 我们如何在不意外违反这个规则的情况下创建可重复使用的组件?
- 我们
  
  能够
  
  在组件中添加新道具, 如
  
  编号
  
  。这样,开发者就可以为每个实例指定一个独特的值。
- 这行得通,但取决于开发者
  
  回忆
  
  提供价值, 并确保它是全球独特的。 说起来比做起来容易!
- 幸运的是 React 团队创建了帮助我们的新工具:
  
  使用编号
  
  钩子.
- 在我们的组件中,我们可以输入:

```js
function LoginForm() {
  const id = React.useId();
}
```

- 此组件的每个实例将获得不同的价值。 举例来说,如果我们做了两个例子,我们会注意到
  
  编号
  
  变量等于
  
  : r0 :
  
  在第一个和
  
  : r1:.
  
  在第二个。
- React 钩入组件实例。
  
  因此,这个身份证明是活在例中, 可以在制作过程中被提取出来。
- 这意味着价值
  
  横跨各个区域。
  
  编号
  
  永远等于
  
  : r0 :
  
  首先,每一次审判

> 视频跳过 。

这是录像上的游乐场:

> 另一个福利
>
> 那个 `useId` 钩子很特别 **It produces the same value across server and client renders.** 这是一个非常特殊的财产, 和一些很难复制 没有特别的 React- 提供解决方案。
>
> 以后这个课程,我们会学到更多 [server-side rendering](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/01-server-vs-client-rendering)以及它带来的复杂情况。
