# 业绩

Source: https://courses.joshwcomeau.com/css-for-js/03-components/05-tooling-performance

## (备选课程)

当涉及到 CSS-in-JS 工具类 styled-components,大量关注这些工具的性能,以及它们是否会损害用户体验.

这篇文章审视了当前 styled-components,与其他解决方案相比。 **This is an optional lesson.** 如果你对表演没有内在的兴趣,你可以跳过这个—— 对于喜欢这种东西的人来说,这是一个学术课。

---

说到表演,主要有两件事

1. 有捆绑的bloat —— 库中添加的 KB 数量 。 JS 捆绑。
2. 上面有“挂载和更新速度”——这是指改造这些机器需要多长时间。
  
  随便你怎么说
  
  元素进入 CSS 课,并挂入样式表。 在初始挂载时, 或当动态样式改变时 。

让我们轮流看看他们。

## 套装大小

styled-components 是一个很小的模块; [it weighs 8.4KB gzipped](https://bundlephobia.com/package/styled-components),截至2026年初的6.3.11版本. 高兴的是, 捆绑大小已经得到了 *smaller*而不是更大的, 随着工具的发展!

我认为,8KB是一个 *very* 图书馆完全具有以下特性的合理价格: styled-components.

上下文:新闻网站的大型英雄形象可能为200KB,或更大. 比较不是苹果对苹果,因为浏览器必须做更多的工作 JS 而不是像图像那样的二进制数据, 但是,当它降到它, 我认为我们不需要汗出一个捆 不到20KB 的碰撞 对于我们应用程序的核心组件(毕竟, React 单枪匹马超过40KB,角2重100KB!

## 挂载和更新速度

考虑以下代码:

```jsx
const Button = styled.button`
  color: red;
`;

ReactDOM.render(
  <Button>Hello World</Button>,
  document.querySelector('#root')
);
```

当这个代码运行时, React 将使得 `styled.button`,则 styled-components 图书馆需要做一些事情:

1. 生成一个类名,
  
  按钮-abc123
  
  ,它持有关联 CSS 声明(在这种情况下,
  
  颜色:红色;
  
  ).
2. 将该类插入到
  
  <head>
  
  文件编号,a
  
  <style>
  
  标签
3. 显示 a
  
  按钮
  
  与相关类别相关的元素,
  
  <button className="button-abc123">

它重复每个 styled component 在您的应用程序中 QQ

听起来可能要花点时间 但是... styled-components 已经得到了 *ridiculously* 在过去几年里得到了优化。

几年前,我用一个基准工具 来比较不同的业绩 CSS 解决方案。 在主要试验“山深树”中,它挂着一棵600多棵树。 styled components,在一个深沉的结构中:

![Screenshot of a benchmarking tool, showing a very deep tree of styled-components](../../images/04_modern_component_architecture_05_01_screenshot_of_a_benchmarking_tool_showing_a_very_deep_tree_of_styled_components.png)

我的台式电脑上有结果:

- styled-components: 16.5ms.
- Emotion: 17.5ms.
- 直立内线样式: 28.3ms

记住,这个基准使 *600* styled-components 在页面上立即。 这是很多! 我用这个 styled-components 在课程平台上,您现在看到的页面只有~200个样式组件实例。 但即使元素数量相对较多,这项工作也会在16.5ms(大概是眨眼时的1/20)完成.

基准工具还显示更新动态样式的速度,而这种速度往往甚至更快(这有道理,因为更新通常比挂起更不起作用).

当然,在低端硬件和移动设备上,这些数字看起来会更糟。 但即使我们假设它需要10倍长,165毫秒。 这仍然是一个不可思议的很小的时间。

> 运行自己的基准
>
> 遗憾的是,截至2025年9月,我所用的基准工具似乎已不再在线。 如果你在将来读它, 可能已经修复了错误。
>
> - 尝试基准
> - 查看基准在 Github

## 服务器侧渲染

还有一个 *huge* 我们得谈谈的事: **server-side rendering (SSR).**

如果你使用一个元框架像 Next.js, Gatsby, Nuxt,或 SvelteKit这些工具是服务器端的

在一个标准非SSR 应用程序,用户收到一个大多是空的 `index.html` 文档。 他们会盯着空白的白色屏幕直到 JS 捆绑已被下载、 解析并执行 。

与 SSR,所有的工作都是在时间之前完成的,或者在用户要求网页时完成,或者在编译应用程序时提前得多. 那个 HTML 他们收到的文件已完全形成和样式。

**This means that users will see all of the styles immediately.** 在此之前 JS 捆绑已下载 。 在此之前 styled-components 运行时间被执行 。 在完成所有上载/更新工作之前。

现在,有一个缺点,我应该承认。 初始数据 HTML 文档 用户接收的文档, 带有所有的标记和样式, 将不会 *interactive*。这意味着任何习惯 JS (如: `onClick` 处理器),直到 JS 捆绑已被解析并执行 。

通过使用 styled-components增加重量 创造更多工作 至少理论上, styled-components 可增加“交互时间”、 用户查看一个完整结构的时间 HTML 文档实际上还没有准备好。

**But how much time are we actually talking about?** 在典型的3G连接上 我们可以下载8KB [about 30 milliseconds](https://www.calculator.net/bandwidth-calculator.html?downloadsize2=8&downloadsize2unit=KB&bandwidth2=2&bandwidth2unit=mb&ctype=2&x=Calculate#download-time)。将会有更多的时间去分析 JavaScript,然后在16ms左右创建和应用所有样式。

让我们非常保守地说,做所有这些工作需要100ms,把“互动时间”推迟了十分之一秒。 **Is this noticeable by the user?** 他们会尝试与一些需要 JS 在这百米窗口里?

**Here's something else to consider:** 如果我们遵循语义 HTML 最佳做法, *most* 页面上的东西即使没有 JS。我们应该能够点击链接访问新页面,或者提交搜索或登录的表格。 在这个课程平台上,你可以禁用 JS 完全,事情还在工作! 只有视频、代码操场和交互式部件需要 JS.

## 总结

当我们谈论性能时,应该始终注重实际的用户体验. 具体而言,使用工具对现实世界有何影响?

当涉及到 CSS-in-JS 类似 styled-components我越来越相信他们没有 *noticeable* 对用户经验的影响, *especially* 在服务器侧式上下文中(如果您关心性能,您应当 *absolutely* 正在使用 SSR).

然而,我们社区中这么多人 相信工具如 styled-components 对业绩产生了很大的负面影响。 为什么?

我认为有两个原因:

1. 何时 styled-components 最初推出的,很多年前,它的优化程度远不及今天. 可能人们依靠陈旧的新闻来获取信息。
2. 痷
  
  看来
  
  喜欢 styled-components 应该很慢,因为它必须做所有这些额外的工作 上山。

这是一个不幸的事实, *most* 我们对于业绩的看法来自假设或综合基准,而不是现实世界的经验。 某些"性能提示"被传递 并应用 从来没有运行测试 看看它们是否有帮助。

幸运的是,在这些图书馆工作的聪明人已经为我们做了所有优化,这样我们就可以不用内疚地使用这些工具了!
