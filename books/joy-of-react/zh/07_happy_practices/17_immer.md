# 缩合

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/08-immer

一条主要规则 React 这是 *state is immutable*。这是真的,无论我们谈论 `useState` 或 `useReducer`.

我们的状态越复杂,就越巧妙地想出如何在没有任何变化的情况下做出必要的改变。

假设我们在制作一个日历应用程序, 我们有一系列 `events`它可能看起来是这样的:

```js
const [events, setEvents] = React.useState([
  {
    eventId: 'coffee-with-samantha',
    date: '2023-01-01T12:30:00.000Z',
    metadata: {
      invitees: [
        {
          name: 'Samantha',
          email: 'samboombox123@aol.com',
        },
      ],
    },
  },
  {
    eventId: 'focus-time',
    date: '2023-01-01T15:00:00.000Z',
    metadata: {
      notes: 'Time for me to focus!',
    },
  },
  {
    eventId: 'team-meeting',
    date: '2023-01-02T10:00:00.000Z',
    metadata: {
      notes: 'Weekly team catch-up call!',
      invitees: [
        {
          name: 'Sadb Fabian',
          email: 'sfabian@widgetco.com',
        },
        {
          name: 'Gerarda Nicomedes',
          email: 'gnicomedes@widgetco.com',
        },
        {
          name: 'Sagit Edvaldo',
          email: 'sedvaldo@widgetco.com',
        },
        {
          name: 'Denis Seppo',
          email: 'dseppo@widgetco.com',
        },
      ],
    },
  },
]);
```

现在,让我们假设我们想 **remove Gerarda Nicomedes from the team meeting.** 我们如何做到这一点而不改变 任何阵列或物体在 React 州吗?

**I've set up a little playground for you to try and solve this.** 如果你愿意的话,你可以花几分钟时间试图解决这个问题.

游乐场就像一个迷你测试框架. 它会显示预期的结果 与你返回的实际价值。 成功解决问题后,右上角会出现"QQ".

> 冻结对象和阵列
>
> 为了保证你没有变异 我锁定了所有的物体/阵列 [Object.freeze](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)。如果你的改变似乎没有任何效果, 或者如果你得到奇怪的错误信息, 这可能是因为你试图变换一个被冻结的对象/阵列。

> 提示
>
> 你不妨回顾一下 [“Filter” JavaScript Primer lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08-array-iteration-methods),以及 [“Spread Syntax” JavaScript Primer lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread).

> 解决方案代码
>

>
> ```js
> function updateState(currentState) {
>   // Pluck out some variables, to help us later on.
>   const relevantEvent = currentState[2];
>   const { invitees } = relevantEvent.metadata;
>
>   // Create a new list of invitees using `filter`.
>   // It should include all teammates except Gerarda.
>   const nextInvitees = invitees.filter(
>     invitee => invitee.email !== 'gnicomedes@widgetco.com'
>   );
>
>   // Create a brand-new team-meeting event, with
>   // all the same stuff, but with this new list
>   // of invitees.
>   const nextEvent = {
>     ...relevantEvent,
>     metadata: {
>       ...relevantEvent.metadata,
>       invitees: nextInvitees,
>     }
>   };
>
>   // Create a brand-new list of events, including
>   // the first two unchanged events, as well as our
>   // brand-new team-meeting event.
>   return [
>     ...currentState.slice(0, 2),
>     nextEvent,
>   ];
> }
> ```
>
> 这个问题有很多潜在的解决方案,包括一些可能比这更优雅的解决方案! 但不管你如何切开, 这是一个棘手的问题 解决而不发生任何变化。

如果你好奇这个游乐场是如何运作的, 在验证方面,你可以打开它。 CodeSandbox 以查看所有文件。 在操场右上角单击图标。

## 嘘!

因此,我有很多做这种事情的经验;在雷杜克斯的早期,我们州的许多地方看起来是这样的! 即使有了这种经验,我还是觉得这是一个相当棘手的问题。

我们不允许任何变异 都造成了问题 *much* 比应该更难 如果我们能改变状态 我们可以用1行代码解决这个问题:

```js
function updateState(currentState) {
  currentState[2].metadata.invitees.splice(1, 1);

  return currentState;
}
```

(当然, [splice method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) 也不完全方便用户。 但总的来说,这个解决方案需要少得多的头痛!).

如果有办法解决问题怎么办? *without* 真正改变基础数据?

这就是伊默进来的地方。
