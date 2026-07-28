# 州管理工具

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/10-global-state

## (备选课程)

所以这是最常见的一个 React 有人问我:

> 我们应该用雷杜克这样的东西来为我们管理全球状态吗? 还是 React 自己能胜任吗?

令人失望的是,我对这些问题没有一个简单的是/否答案. 很遗憾的答案是 *it depends!*

在这个教训中,我们要深入探讨这些问题. 我们将探索一些历史 围绕雷杜克斯是什么, 为什么它一直有用, 和今天的情况。 我也会分享我用来决定 如何管理应用程序状态的公式。

## 一些背景信息

早年时 React,预计 React 只会是 *one piece* 您的前端堆栈。 最佳做法是结合 React 和Flux,Redux,或者MobX之类的东西.

具体来说,这个想法是用来 React (单位:千美元) *local state*,以及类似 Redux 的工具 *global state*.

"本地状态"是应用程序中某一部分仅需要的状态. 我们在这个模块中看到的大多数例子都是当地的州. 比如你点击了多少次“太涅”, 或控制文本输入的当前值。

另一方面,“全球状态”是用于更广泛的事物。 例如,关于当前登录用户的数据。 也可能是目前选择的颜色主题(暗/光). 一个单一的全球状态可能用于应用程序的十几个不同的角落.

(这两个类别之间的线条可以模糊;它更多的是光谱而不是二进制选择.

我当时的想法是 React 州非常适合小的,简单的地方州块,但对于全球州来说,州份不够强大或灵活. 将一个状态变量移动到整个应用程序太难了,而且很难协调复杂的状态变化.

从~2014-2016年,一些软件包竞相成为"全球状态"合作伙伴. React最后,无争议的冠军是 [Redux](https://redux.js.org/).

### 介绍到 Redux

很难描述Redux不继续 *huge* 准确,但我会尽力迅速总结一下

在Redux中,我们的全球状态被代表为一个单物体,漂浮在我们之外 React 应用。 这个状态不能直接编辑;相反,Redux会听"动作",事件表明我们应用程序中发生了一些事情.

所有的动作都被Redux精心记录, 几乎可以被读作一个故事来理解我们应用程序中发生的事情. 例如,电子商务应用程序的日志可能是这样:

- 用户日志
- 用户提交搜索表
- 从服务器收到的搜索结果
- 用户点击搜索结果的“ Page 2 ”
- 从服务器收到的搜索结果
- 用户在推车上添加了“你好,凯蒂咖啡机”项目

每个动作都通过Redux点火,我们可以写一些代码来控制这些动作应该如何影响状态. 例如,我们如何处理最后一个“添加项目”动作:

```js
// This isn't *exactly* how code looks in Redux,
// but the core idea is the same:
function addItemToCart(state, action) {
  const nextState = [
    // All of the current items in our cart...
    ...state,
    // ...and this one new item:
    {
      id: action.item.id,
      quantity: action.quantity,
    }
  ];

  return nextState;
}
```

喜欢在 React, Redux 中的状态更新是不可改变的。 事实上,Redux状态有很多共同点 React 状态! 但是Redux给了我们额外的超能力.

例如,Redux devtools有一个被称为"时间旅行调试"的功能. 我们可以通过雷杜斯的细心行动记录, 检查UI在每一时刻, 倒行逆施和贫困。 Redux 是一个 *ultimate* 调试时的侦探工具 。

而Redux是不可思议的定制。 它提供了一堆额外的API,如中件和存储增强器,以扩展Redux的外置功能. 因此,Redux加载的丰富生态系统,工具使得Redux更加强大.

**But all of this power and flexibility comes at a cost:** 使用Redux时会有大量摩擦. 一切都需要多一点时间 需要多一点代码 因为你必须拿出一堆东西 关于Redux的#1投诉是"锅炉板太多".

也有一个相当陡峭的学习曲线。 Redux大量依赖功能编程原理,这些原理需要一段时间才能将你的思想包围起来.

### 现代的关联性 React

因此,几年前使用Redux来管理全球状态被认为是"最佳做法". 但是在现代钩子时代,今天的情况如何? ReactRedux 仍然相关吗?

这是一个有争议的问题,在社区中仍然有很多争论。 没有一个被广泛接受的答案。

有人说Redux和以往一样有用;它提供了一吨精密的工具和见解. 他们会指向 NPM 下载数字,显示Redux是 *still growing* 受欢迎者:

![Graph showing Redux downloads going from 1 million in 2018 to 9 million in 2023. The line is mostly linear but does curve upwards slightly.](../../images/02_state_25_01_graph_showing_redux_downloads_going_from_1_million_in_2018_to_9_million_in_2023.png)

在另一边,人们会指出 React 在过去的几年里,已经发生了很大的变化。 单枪匹马的能力大为增强. 它甚至融合了Redux的一些特征,比如: [useReducer hook](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/07-use-reducer)现代 React 提供大部分好处,没有缺点。

有趣的是,雷杜克斯是由丹·阿布拉莫夫和安德鲁·克拉克创作的. 两人现在都在研究 React 核心团队,并且已经与Redux保持距离. 以下是Dan在何时选择使用Redux时要说的话:

![](../../images/02_state_25_02_dan_abramov.jpeg)

дэн

@

丹布拉莫夫语

我很难想到一个我想自己用它的案子

2022年9月1日.

**Here's what I think:** 两组都有好评 我觉得他们 *both* 在某些情况下, 但是这真的取决于我们构建的应用程序的类型。

### 我的偏见

我要阐述我的观点 但首先我想和雷杜斯分享一下我的个人经历

我是雷杜斯的“早期收养者”。 我开始用它做副项目, *loved it*一旦我得到了它, 它感觉如此优雅和愉快我。

我和Redux一起工作过 包括Breather、Unsplash和Khan学院 我还用Redux做了许多附带项目

例如:几年前,我创造了 [Beatmapper](https://beatmapper.app/),用于VR节奏游戏“Beat Saber”的3D级编辑器:

这个项目使用 Redux *extensively*我相信这在维护应用程序方面 很有帮助

我还有很多其他项目 *don't* 使用 Redux 。 例如,这个课程平台根本不使用Redux! 我的博客也没有 [joshwcomeau.com](https://www.joshwcomeau.com/).

**For me, whether or not to use Redux really depends on the type of application.** 一个博客、一个课程平台和一个Beat Saber级别编辑器 *very different* 项目类型,不同的工作需要不同的工具。

## 应用程序类型

大致来说,我认为所有网络应用程序可以分为三类:

![A 3-column diagram showing types of applications. Each category is discussed below](../../images/02_state_25_03_a_3_column_diagram_showing_types_of_applications_each_category_is_discussed_belo.png)

### 1. 状况不大

第一类包括我们称之为“网站”的大部分内容。 静态网站、新闻网站和博客都属于这一类。

很明显,这些应用可能还有相当一部分 *local* 状态! 例如,我的博客有一些 *very* 动态部件 。 但从 *global* 州,事情是相当微小。

### 2. 主要是客户国

这个类别大多是"曾经是桌面应用程序的东西". 照片店、视频编辑和文字处理器都属于这一类别。

在这个类别中,有很多复杂的全球状态. 我们做了很多国家操纵 *in the browser*. 我们仍然可能保存结果"在云中"而不是用户设备上,但它们基本上是客户端重的应用程序.

### 3. 主要服务器状态

在这一最后类别中,我们有主要与下列用户合作的网络应用程序: *server* 状态。

我认为最清楚的例子是分析仪表板:

![a generic analytics dashboard, showing traffic analytics](../../images/02_state_25_04_a_generic_analytics_dashboard_showing_traffic_analytics.png)

我们数据库里有一堆复杂的数据, 我们的应用程序可以获取这些数据, 并将其呈现给用户。 这些应用程序基本上是让用户读取和操纵生活在某个地方的数据库中的数据的接口.

这是一个广泛的类别。 大多数CRUD? 应用适合它,包括大多数SaaS应用,社交网络,搜索引擎,电子商务网站等.

好吧,既然我们已经确定了这些类别, 让我们谈谈为什么它们很重要。

## 工作的适当工具

所以,我认为把应用分成这些类别很重要的原因是 *the challenges are different*.

对于大多数是静态网站 *Category 1*说到全球状态 我们不必担心 没有多少,而且往往(相对)直截了当. 虽然挑战很多, 我用这个 React 专为全州服务 效果很好

用于客户端重的应用程序 *Category 2*, **Redux is awesome.** 我不会说它 *necessary*—React 在过去几年里,确实能力大大提高了,但它仍然是一个非常有用的工具。 Redux帮助保持代码的简单,即使特性变得越来越复杂. 并且它有很多内置的性能优化.

当我们谈论服务器重的应用程序时 事情变得有趣 *Category 3*.

这一类别中与国家有关的最大挑战都与网络有关:

- 在正确的时间获取正确的数据 。
- 确保数据不会因为
  
  重新验证它
  
  (又挑),按具体情况定制复验.
- 缓存
  
  使多个组件不会不必要地重复请求。
- 乐观的UI更新,以便我们"预测"网络请求将如何解决.
- 倾斜
  
  ,请求数据小块,并让用户根据需要提取新数据。

**And here's the thing:** Redux根本没说他们是谁! Redux是一个状态管理工具,对网络的东西没有帮助.

过去几年来,出现了几种工具,即: *purpose-built* 帮助我们应对这些与网络有关的挑战。 这些工具包括: [Apollo](https://www.apollographql.com/), [react-query](https://react-query-v3.tanstack.com/),以及 [SWR](https://swr.vercel.app/)我们将在单元3中更多地了解他们!

如果你正在建立一个电子游戏,或者一个音频编辑器,Redux是伟大的. **But most of us aren't building those sorts of applications.** 我估计95%的 React 申请要么是第1类,要么是第3类。

因此,这就是我用来 确定使用哪种工具的心理模型:

1. 如果它是一个静态的网站, 像我的博客,我使用 React (在上下文的帮助下,在下文讨论)
  
  模块4
  
  ).
2. 如果它是一个客户端重的应用程序,比如我的Beat Saber级别编辑器,我使用Redux作为全球状态.
3. 如果它是一个服务器重的应用程序 像这个课程平台,我使用 React + 帮助网络的东西。 我用Vercel的药
  
  水资源
  
  在这个课程平台上,我没有抱怨。

这是我发现最好的公式, 经过多年的经验和数十个项目, 但是,很多这样的方案 确实是主观的偏好。

**But here's something I can say pretty objectively:** React 在过去几年里发生了巨大变化, *way* 更厉害 你当然可以 *absolutely* 建造大型、精密的应用程序,而无需任何其他国家管理图书馆。 你没有 *need* Redux,你不应该觉得压力 学习它。

如果你是新来的 React我建议你花一两年时间 去买舒适的建筑应用软件 React,使用本课程所涵盖的工具。 你将来总可以探索雷杜斯,看看是否觉得有用!

说实话,没有太多的"错误"的方法来构建应用程序. 我们生活在富足的时代,有很多惊人的工具。 最重要的事情是不要被一时的学习所压倒!

所有这一切,还有一个皱纹 我们应该谈论: **Redux Toolkit.**

## Redux 工具箱和RTK查询

在过去几年里,Redux团队一直努力创造 [Redux Toolkit](https://redux-toolkit.js.org/)一个有观点的工具集 旨在与Redux合作的一些粗糙的边缘

这个工具包包括一个项目, [RTK Query](https://redux-toolkit.js.org/rtk-query/overview),这个工具或多或少是Redux兼容版本的反应-query / SWR.

页:1 *would* 但不幸的是, 我根本不同意 被烤成Redux工具箱的意见。 我将在下面分享我的 qui 任何好奇, 但外卖是,我计划 继续使用"Classic"Redux, 没有Redux工具包。

如果你喜欢 *already* 使用Redux工具箱,我认为RTK查询是一个猛烈的哑弹. 使用紧密整合的东西,而不是试图让Redux和SWR好好地一起玩,这样会更有意义.

否则,我很难说 你是否应该用这个组合来代替别的东西。 不会的 *my* 第一个选择,但正如我前面所说,现在有很多伟大的选择, 这个选择对你最好, 取决于你正在构建的应用类型和你的主观偏好。

> 我和Redux工具箱的搭配
>
> 因此,正如我在上面提到,Redux工具包是一个 *opinionated* 一套工具,建在Redux之上,它执行一些公约。 遗憾的是,这些公约与我个人更喜欢使用Redux的方式不相符。
>
> 我首先要说,我有一个 *ton* 尊重Redux团队所做的工作。 你该用几粒大盐来做我将要说的一切: 我完全可以是一个外行者。 总的来说,社区似乎对Redux工具包很满意。
>
> 好吧,让我来解释一下我的问题
>

>
> 在Redux中,有两个不同的概念:
>
> - 行动
>
>   ,用于跟踪发生的事情(例如“用户提交表格”,或“计时器过期”,或“网络请求已完成”。
> - 递减器
>
>   以某种方式改变国家
>
> 在经典的Redux中,动作的本意是和减员器相区别. 如果你的动作在名字里有"设置"(例如: `setUserData`),因为行动应该描述 *events*而不是决定那些事情 *affect*编辑 *reducer* 是决定这项行动对国家有何影响的人。
>
> 这种干净的责任划分,在我看来,是雷杜克斯语中的"秘密酱",使它成为伟大的事物. 单打独斗 `logOut` 可能会影响“用户”减量器和“会议”减量器。 我们可以观察各种动作的流转,以获得鸟类对我们的应用中发生的事情的目光,我们可以与减少者协商,看看这些行动有什么影响.
>
> 在Redux工具箱中,动作和还原器被组合在"切片"中. 例如,一个“购物艺术”切片将结合两个改变状态的削减分支 *and* 行动。 每个片段都有自己的专属动作. 因此,行动变得颂扬国家决策者,而不是对事件的笼统描述。
>
> 这听起来可能没什么大不了的, 我不可能解释你是否在大型的,古典结构的Redux应用程序中工作过. 但老实说,它完全不符合 我认为Redux应该如何使用。 我可不喜欢用雷德克斯这样
>
> 我理解Redux团队为什么做出这个改变 正如我所提到的,#1对Redux的抱怨是"太多锅炉板". 通过合并动作和减压器,意味着开发者不必跳过一个 `actions.js` 文档和 a `reducer.js` 文档,他们花的时间更少 写代码。
>
> **But here's a question:** 是锅盘 *really* 这么糟?
>
> 我的意思是,它必须是, 如果它是#1投诉,对不对? 但想想,如果雷杜斯提供 *ton* 价值,如果它是你堆叠中不可或缺的部分, 你真的介意现在花几秒钟,然后创建明确的动作吗?
>
> 当我在汗学院工作时,我们使用了雷杜斯,说实话,这对我们没有多大价值. 我们没有大量的全球客户端状态。 所以有点 *did* 感觉我们花太多时间 在Redux锅炉板上, 相对于我们从它得到多少价值。
>
> 与我从Redux获得的利益相比,锅炉板是绝对微不足道的。 差一点! 但是:Redux之所以有帮助的很大一部分是晶体清晰事件日志. 我们一起粉碎了Redux最有用的部分之一!
>
> 因此,我将继续在我的客户重项目中使用"经典"Redux. 我很高兴继续创造明确的行动, 因为好处是值得的。
