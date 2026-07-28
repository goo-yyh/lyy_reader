# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/08.01-lift-exercises

## Toonie 点击器

“Cookie Clicker”是一款网络游戏。 你点击一个大饼干来赚取积分,然后用这些积分来购买那些点击饼干给你的项目.

在这个练习中,我们将建立一个简单的游戏版本. 而不是饼干,我们将使用加拿大太尼。

**Acceptance Criteria:**

- 页面底部的“你的硬币余额”应更新,以显示
  
  数值
  
  .
- 点击硬币应使这一数值递增2(因为它是2美元硬币).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> 由于这个解决方案涉及多个文件,所以解决方案显示在一个完整的游乐场中,而不是作为一个静态代码片段:

> 调用具有调用功能的状态代理
>
> 如果你有前科的话 React 经验,你可能会想知道 为什么我们没有谈论 *callback form* 用于建州功能:
>
> ```jsx
> setNumOfCoins((currentValue) => {
>   return currentValue + 2;
> });
> ```
>
> 我们稍后将深入探讨这个问题, 包括为什么存在这种二级形式, 以及何时使用它。 现在,我想如果我们假装这个选择不存在,那会更容易。
