# 自定义钩

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/06-custom-hooks

React 支持 *custom hooks*。这意味着除了钩子之外, React喜欢 `useState` 和 `useEffect`,我们可以创建 *our own* 钩子之类的 `useInterval` 和 `useOnScroll`.

**Custom hooks are the best thing about React hooks.** 他们让整个API闪耀,说实话,我一直焦急地等待着我们到达航线的这个点,以便我能够与你们分享!

如果你一直在努力去理解 为什么人们喜欢钩子, 希望这个教训会使它清楚!

## 没有听起来那么可怕

首先要明白的是,我们不是 *really* 发明我们自己的钩子。

当我第一次听到“海关钩”这个词时,听起来很吓人,就像只有最先进的电力用户才会使用的东西。 钩子用默认的就够硬了!

当我开始想他们 **custom hook combos.**

举个例子

视频摘要

- 所以在过去的几堂课里 我们一直面对着现代最恐怖的部分 React编辑
  
  使用效果
  
  钩子是
  
  臭名昭著地说
  
  难搞!
- 虽然钩子肯定有其缺点, 它们有一个不可思议的颠倒:
  
  能够创建自定义钩。
- 在这部影片中,我们重温我们之前看到的一次演习,我们
  
  数字时钟
  
  :

```jsx
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}
```

自定义钩子允许我们 *bundle* 多个 React 钩入一. 事情是这样的:

```jsx
function Clock() {
  const time = useTime();

  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
```

我创立了一个新的功能 `useTime`,该函数管理与 `time` 状态,包括保持状态的效果!

函数返回 `time` 状态变量,因为那是在 `Clock` 组件 :

```jsx
const time = useTime();
```

定制钩有两个优点:

1. 代码组织. 通过将状态/效果从组件中移出,更容易理解什么是
  
  时钟
  
  组件有。 给钩子起个名字
  
  时间
  
  我们可以说清楚它的作用
2. 代码重复使用。 因为我已经把逻辑 移到它自己的功能,我可以
  
  份额
  
  与其它组件一起运行。 如果任何组件需要知道时间,则自动与 React 状态,我只需要导入此函数。

乍一看,这似乎并不令人印象深刻。 毕竟,我们可以 *already* 使用 plain ol 来共享组件之间的逻辑 JavaScript 函数。 什么让"海关钩子"特别?

确实,常规函数允许我们重新使用逻辑,但让我们再看看这个自定义的钩子.

我强调过"纯粹" JS" 逻辑:

```jsx
function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );

  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
```

我们确实有一些"纯" JS 这里的东西——创建 `Date()` 对象,起始间隔——但 *most* 这些东西是“React 逻辑”。

使定制钩子特别的是它们 *integrate with the React lifecycle*.

我们 `useTime` 钩子不是用来计算输出的,像典型的纯度 JS 函数。 相反,它创造了一个 React 状态变量,并管理一个长期运行的间隔,包括当母组件卸载时对其进行清理。 这不是典型的 JS 函数可以。

**One final gotcha:** 您的习惯钩必须从“使用”一词开始。 如果我们把自定义的钩子改名为 `getTime`举例来说,我们会得到这样的警告:

React 钩子 "React.usestate"在函数中称为"GetTime",它既不是一个 React 函数组件或自定义 React 钩功能.

(这个提示没有在视频中显示,因为当这段视频被拍摄时,我还没有将一个插件融入游乐场.

记得我们谈论 [Rules of Hooks](https://courses.joshwcomeau.com/joy-of-react/03-hooks/02-rules-of-hooks)第一条规则是:

1. 钩子必须被调用在一个范围 React 应用。 我们不能叫他们出去 React 组件。

此规则的一个例外是定制钩. 我们被允许使用 React 钩子 `useState` 和 `useEffect` 函数 *if* 函数是一个自定义钩子。 我们声明,一种功能是一种习惯钩,它从“使用”一词开始,并确保它遵循《虎克规则》(例如,我们不能叫它“使用”) `useTime` - 有条件的,在我们的组成部分之内)。

> 视频跳过 。

这是上面视频的代码:

```html
import React from 'react';
import format from 'date-fns/format';

function Clock() {
  const time = useTime();
  
  return (
    <p className="clock">
      {format(time, 'hh:mm:ss a')}
    </p>
  );
}

function useTime() {
  const [time, setTime] = React.useState(
    new Date()
  );
  
  React.useEffect(() => {
    // Effect logic
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => {
      // Cleanup logic
      window.clearInterval(intervalId);
    };
  }, []);
  
  return time;
}

export default Clock;
```
