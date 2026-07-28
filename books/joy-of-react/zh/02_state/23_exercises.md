# 练习

## Toonie 点击器

“Cookie Clicker” 是一款休闲网页游戏。玩家点击一块大饼干赚取积分，再用积分购买能够自动点击饼干的物品。

在这道练习中，我们会构建一个简化版本，只是把饼干换成加拿大的两加元硬币 Toonie。

**验收标准：**

- 页面底部的 “Your coin balance” 应显示 `numOfCoins` 的当前值，并随状态更新。
- 点击硬币时，这个值增加 `2`，因为 Toonie 的面值为 2 加元。

**实现要点：**

这道练习涉及多个文件。重点是让点击硬币的组件与显示余额的组件共享 `numOfCoins` state，并通过 prop 把当前值或更新能力传递给需要它的组件。

> 使用回调函数调用状态更新函数
>
> 如果你有一些 React 经验，可能会好奇为什么还没有介绍状态更新函数的**回调形式**：
>
> ```jsx
> setNumOfCoins((currentValue) => {
>   return currentValue + 2;
> });
> ```
>
> 这种函数式写法会基于 React 最新的待处理值计算下一状态。当新状态依赖旧状态时，尤其是可能连续排入多次更新时，它是更稳妥的形式：
>
> ```jsx
> setNumOfCoins((currentValue) => currentValue + 2);
> ```
