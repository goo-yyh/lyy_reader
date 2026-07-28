# 一个激动人心的新世界

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.01-exciting-new-world

视频摘要

在这个教训中,我们探索了电子商务应用的一些不同的装载策略.

在左边,我们有几个不同的类别。 通过点击不同的分类,我们加载了不同子集的鞋子. 我们从 URL 获得分类,它使用 [dynamic segment](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.03-dynamic-segments), `/shop/[categorySlug]`.

在一个真正的应用中, 这将涉及一个数据库查询, 但我们再次假装它在 JS这是不切实际的快速,所以我增加了一个人为的延迟:

```jsx
export async function getShoesForCategory(category) {
  await delay(2000);

  return SHOES.filter((shoe) =>
    shoe.categories.includes(category.toLowerCase())
  );
}

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));
```

由于这2秒的延迟,用户体验是可怕的;用户在等待鞋子加载时盯着空白的白色屏幕:

在这部影片中,我们深入探索两个独立的解决方案:

1. 使用水资源小组委员会的“经典”方法
2. 利用现代新方式 React 暂停

**This isn't really the sort of video I know how to transcribe effectively.** 我强烈鼓励大家看好整件事,看看我如何执行两种不同的方法,看看结果!

> 视频跳过 。

胡说,我们覆盖了很多地面在那一个! 正如我在录影带中提到的, 不要担心,如果你感到不堪重负: 我们会更多地了解这些东西是如何在前面的课中发挥作用的。

(我也承认我还没有真正 *define* “暂停”对于你来说;我认为从实际影响入手会有所帮助,但请放心,我们将很快得到理论!”

您可以看到此工程的全部代码 [on Github](https://github.com/joy-of-react/next-sole-and-ankle)我承诺了最后的解决方案,使用悬念通过 `loading.js`,但您可以在 [the `/alternatives` directory](https://github.com/joy-of-react/next-sole-and-ankle/tree/main/alternatives).

我们谈到了这个项目中几个不同的下一个概念。 您可以在接下来的文档中学到更多 :

- 嵌入式布局
- 路由处理器
  
  (用于API线路).
- 使用加载.js

> SWR还有用吗?
>
> 从上面的教训中,我们看到现代 React,带有服务器组件以及悬浮和流线 SSR,提供了令人振奋的新的方法来获取数据。 您可能想知道: 是否有像 SWR 这样的图书馆 React 问这个陌生的新世界?
>
> 老实说,我觉得陪审团还没到
>
> 我们在这段视频里看到的东西是 *super new*. SWR是一个经过战斗测试的库,可以处理一系列广泛的不同的情况,如果这些新东西都一样灵活,那么还有待观察.
>
> 在此期间,我肯定认为值得理解如何使用SWR这样的图书馆. 如果你想找份工作的话 React 开发者,你和SWR这样的客户端数据比对库合作的概率非常高.
