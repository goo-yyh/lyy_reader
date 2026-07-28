# 状态管理工具

应用应该使用 Redux，还是通过 React 内置 API 管理共享状态？这个问题没有通用答案。选择取决于数据由谁拥有、更新如何协调，以及产品需要哪些调试或缓存保证。

本节会说明 Redux 的定位，区分客户端状态与服务器状态，并给出选择最小合适工具的判断模型。

## 背景知识

React 诞生早期，人们通常认为它只会是前端技术栈中的**一部分**。当时的最佳实践，是把 React 与 Flux、Redux 或 MobX 等工具结合使用。

具体来说，React 负责**局部状态**，Redux 等工具负责**全局状态**。

“局部状态”只在应用的某个区域中使用。本模块前面的大多数示例都属于局部状态，例如点击 Toonie 的次数，或受控文本输入框的当前值。

“全局状态”则影响更广泛的区域，例如当前登录用户的信息、当前选择的深色或浅色主题。一份全局状态可能被应用中十几个不同位置使用。

这两类状态之间的界限并不清晰；它们更像一条连续光谱，而不是非此即彼的二元选择。

当时人们认为，React state 很适合处理小而简单的局部状态，却不够强大、灵活，难以承担全局状态：在应用中跨越较远层级传递状态很麻烦，协调复杂状态变化也很困难。

大约在 2014 到 2016 年间，许多库都在竞争成为 React 的“全局状态”搭档，最终最具影响力的是 [Redux](https://redux.js.org/)。

### Redux 简介

完整介绍 Redux 很容易偏离本课主题，下面只概括它的核心思想。

在 Redux 中，全局状态表现为 React 应用之外的一个对象。这份状态不能直接编辑；Redux 会监听 action，也就是表示应用中发生了某件事情的事件。

Redux 会细致记录所有 action。顺着日志阅读，几乎就像在读应用运行过程的故事。电子商务应用的日志可能如下：

- 用户登录。
- 用户提交搜索表单。
- 收到服务器返回的搜索结果。
- 用户点击搜索结果的 “Page 2”。
- 收到服务器返回的搜索结果。
- 用户把 “Hello Kitty Coffee Machine” 加入购物车。

每个 action 都会流经 Redux，而我们可以编写代码，决定它应当如何影响状态。例如，最后一条“把商品加入购物车”的 action 可以这样处理：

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

与 React 一样，Redux 中的状态也要以不可变方式更新。两者其实有许多共同点，不过 Redux 还提供了一些额外能力。

例如，Redux DevTools 提供“时间旅行调试”。我们可以沿着完整的 action 日志前进或后退，在每个时间点检查界面，也可以暂停状态变化。调试复杂问题时，Redux 因此很像一套强大的侦查工具。

Redux 还具有很强的可扩展性。中间件、store enhancer 等 API 可以扩展其默认行为，围绕 Redux 也形成了丰富的插件和工具生态。

**不过，强大与灵活也有代价：** 使用 Redux 会增加不少工作摩擦。很多操作都需要更多时间和代码，因为必须搭建额外结构。“样板代码太多”长期以来一直是对 Redux 最常见的批评。

Redux 的学习曲线也比较陡峭。它大量依赖函数式编程思想，需要一定时间才能真正掌握。

### Redux 在现代 React 中的位置

Redux 依然有用，但不再是每个 React 应用的默认必需品。React 内置的 state、reducer 和 context API 已经可以满足许多局部状态和中等规模共享状态的需求。只有当应用确实需要集中管理客户端状态、使用事件式更新、保持可预测的 reducer 逻辑、接入中间件，或利用 Redux DevTools 时，Redux 的价值才会更加明显。

选择方案时，应依据应用的状态模型，而不是 Redux 的流行程度。小型网站、客户端密集型编辑器和服务器数据仪表板面对的约束不同，不应自动套用同一种状态工具。

## 应用类型

作为判断辅助，可以从三类典型形态观察 Web 应用：

![三栏图表，展示下文讨论的三类应用](../../images/02_state_25_03_a_3_column_diagram_showing_types_of_applications_each_category_is_discussed_belo.png)

### 1. 状态很少

第一类包括大多数通常被称为“网站”的产品，例如静态网站、新闻网站和博客。

这些应用仍然可能拥有动态组件和不少**局部**状态，但共享客户端状态通常很少。

### 2. 主要是客户端状态

这一类大多是过去通常以桌面应用形式存在的软件，例如 Photoshop、视频编辑器和文字处理器。

它们包含大量复杂的全局状态，许多状态操作都直接发生在**浏览器中**。结果可能依然保存到“云端”，而不是用户设备，但这些产品本质上仍是客户端密集型应用。

### 3. 主要是服务器状态

最后一类 Web 应用主要处理**服务器状态**。

最典型的例子是数据分析仪表板：

![一个通用数据分析仪表板，展示流量分析数据](../../images/02_state_25_04_a_generic_analytics_dashboard_showing_traffic_analytics.png)

复杂数据存放在数据库中，应用负责获取数据并呈现给用户。这类应用本质上是一层界面，让用户读取和修改保存在远端数据库中的数据。

这是一个很广的类别。大多数 CRUD 应用都属于其中，包括多数 SaaS 产品、社交网络、搜索引擎和电子商务网站。

明确这三类应用后，就能看出分类为什么重要。

## 为工作选择合适的工具

这些类别之所以重要，是因为它们会产生不同的状态管理问题。

- 以静态内容为主的网站通常只需要局部 React state 和少量 context。
- 如果客户端密集型应用需要让许多功能围绕复杂状态协同工作，并且可追踪的事件日志很有价值，那么它可能适合 Redux。
- 服务器密集型应用主要需要数据获取与缓存层。它们最棘手的问题通常包括：

  - 在正确的时间获取正确的数据。
  - 重新验证已经过期的数据。
  - 缓存数据，避免多个组件重复发出不必要的请求。
  - 协调乐观更新以及数据修改失败后的处理。
  - 处理分页与请求去重。

专门解决这些问题的工具包括 [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)、[TanStack Query](https://tanstack.com/query/latest)、[SWR](https://swr.vercel.app/)，以及 [Apollo](https://www.apollographql.com/) 等 GraphQL 客户端。它们可以与局部 React state 共存；选择其中一种，并不意味着必须把每一个界面值都放进全局 store。

应从能够清楚拥有每份状态的最小模型开始。只有出现明确的协作、调试或性能需求时，再加入 Redux 或其他状态库。

## Redux Toolkit 与 RTK Query

[Redux Toolkit](https://redux-toolkit.js.org/) 是 Redux 团队编写 Redux 逻辑的标准方案，也是官方强烈推荐的方式。新应用应使用 `@reduxjs/toolkit`，而不是通过旧版 `redux` 核心 API 手动组装 store。

它的主要工具包括：

- `configureStore`：提供安全的默认值、开发期检查、中间件配置和 Redux DevTools 集成。
- `createSlice`：同时生成 action creator 与 reducer，并使用 Immer 简化不可变更新。
- `createAsyncThunk`：处理常见的请求生命周期。
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)：处理数据获取、缓存、失效、轮询和 mutation。

使用 slice **并不意味着**只能把 action 写成私有 setter。Redux 风格指南依然推荐使用面向事件的 action 名称。Slice 可以通过 `extraReducers` 响应在其他位置创建的 action，因此 `userLoggedOut` 这样的单个事件能够同时更新多个相互独立的 slice。

Redux Toolkit 在不改变 Redux 核心模型的前提下，减少了意外修改和样板代码：action 描述事件，reducer 计算下一份状态，store 记录最终产生的事件序列。如果项目需要与 Redux 深度集成，可以使用 RTK Query；如果其他服务器状态库更符合技术栈和需求，也可以选择其他方案。
