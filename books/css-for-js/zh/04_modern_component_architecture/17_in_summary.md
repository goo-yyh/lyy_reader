# 内容提要

Source: https://courses.joshwcomeau.com/css-for-js/03-components/16-summary

在现代基于组件的应用中与风格合作最困难的部分之一,就是处理所有的变体. 不幸的是,一个 `Button` 组件可能有 *lots* 视背景情况不同而不同。

在这个模块中,我们看到了许多添加或微调风格的方法,可能不清楚何时使用哪个. 让我们回顾一下我们所看到的方法, 考虑当它们有用。

## 通过道具的核心选项

当我们创造我们 `Button` 组件,我们添加道具 `variant` 和 `size`。例如:

```jsx
<Button
  variant="ghost"
  size="small"
>
  Click me
</Button>
```

我们创造的大多数可重复使用的组件,都会为他们的"核心"选项取少量道具. 这些选项将映射到组件内应用的特定样式。

## 有样式的构成( )

这很重要,不要加 *too many* 核心选项。 很难使用(更不用提维护!)这样起作用的组件:

```jsx
<Button
  fontFamily="Spooky"
  buttonSize="small"
  textSize="small"
  backgroundColor="orange"
  color="black"
  cornerRadius="small"
  hoverEffect="grow"
  focusStyles="default"
  disappearOnClick={true}
  isPartOfAGroup={false}
>
  Click me
</Button>
```

随着我们的应用不断增长,我们最终会有很多"一次性"的要求,就像我们的 `SpookyButton` 从早先。 我们可以利用组成来解决这些问题:

```jsx
/* components/SpookyButton.js */
import Button from './Button';

const SpookyButton = styled(Button)`
  font-family: 'Spooky Halloween Font';
  background-color: orange;
  color: black;
`;

export default SpookyButton
```

我们如何决定一个财产是"核心选项"还是"一次性变体"?. 诚然,有时线条可能有点模糊. 用你最好的判断力 记住你以后总能改变主意! 如果 `Button` 构件开始感到过于压倒性,选择太多,考虑抽取几个由组合组成的变体来减轻精神负荷.

目标应当是为日常常用案例提供道具,为特殊特殊情况提供一次性服务。

## 背景样式

有时,我们想要应用一种风格,只当它属于另一部分,或者在特定情况下.

在这种情况下, 选择合适的道具的工作, 更多的是 *changing the defaults*.

我们在最后一堂课上看到了这个 我称之为"控制巢穴的倒置":

```jsx
const ButtonBase = styled.button`
  /* Standard styles omitted */

  ${ButtonGroup} & {
    border-radius: 0px;
  }
`;
```

这种技巧在我们希望一个变化是"隐性"的时候是有用的. 它可以使开发者(us)不必记住在特定情况下使用特定的变体道具.

这里有点模糊不清 难道我们不能说 `SpookyButton` 是一种上下文样式,随时使用 `Button` 内在 `HalloweenPage`?

```jsx
// Button.js
import { Wrapper as HalloweenWrapper } from '../HalloweenPage';

const ButtonBase = styled.button`
  /* Standard styles omitted */

${HalloweenWrapper} & {
    font-family: 'Spooky Halloween Font';
    background-color: orange;
    color: black;
  }
`;
```

这实现了完全相同的目标,但权衡是不同的:

- 赞成:
  
  我可以看到这些风格与我的其他按钮风格在同一位置,让我知道这个变体是存在的.
- 赞成:
  
  让背景风格"自动". 开发者不需要记住要使用
  
  幽灵按钮
  
  自动发生
- 组合 :
  
  我们的巨头 JavaScript 捆绑。 因为我们需要进口
  
  万圣节
  
  ,这意味着任何使用按钮的页面,也必须下载万圣节页面的所有标记和代码,即使这是二月中旬!
- 组合 :
  
  能够进入
  
  尽可能
  
  在一个位置的背景风格可以压倒一切. 增诸声闻.

超凡的风格 `HalloweenPage`我认为, 弊端大于利。 我们不想泡泡我们的包 *or* 通过添加所有可能的一次性变体来定义我们的风格。

通过保留这个诡计 对于常见的,每天的情况, 我们增加了它的力量,因为我们更有可能 *pay attention* 给他们。 如果有一个地方定义了30种背景风格, 我们可能只是忽略它们, 因为这是太多的 精神管理费 通过每一个。

> 删除 JS 脂
>
> "反转控制筑巢"的想法要求我们导入母组件. 我知道这是很多 JavaScript 开发商很紧张,因为它似乎可以充气我们 JS 捆绑大小!
>
> 依我的经验,这真的不是一个问题。 我保留这个把戏 用于"低级"组件,比如 `TextLink` 和 `Quote`。这些组件往往很小,而且被广泛使用。 这说明我们不停车了 *that* 许多不必要的组件,当我们这样做时,它们往往很小。
>
> 说到这里 *is* 一种避免进口的替代办法。 **I don't recommend it** 对于大多数案件来说,因为它有自己的权衡, 但它可能是一个值得玩弄的把戏 *very* 大型或对性能敏感的应用程序,供高级用户使用。
>

>
> 替代办法是使用数据属性作为选择者:
>
> ```jsx
> // ButtonGroup.js
> const ButtonGroup = styled.div.attrs({
>   'data-id': 'ButtonGroup'
> })`
>   padding: 16px;
>   border: 1px solid;
> `;
> ```
>
> ```jsx
> // Button.js
> const Button = styled.button`
>   border-radius: 16px;
>
>   [data-id=ButtonGroup] & {
>     border-radius: 0px;
>   }
> `;
> ```
>
> 我们没见过 [the “attrs” API](https://styled-components.com/docs/api#attrs)但它是联系特定 HTML 属性与元素。 这意味着,每当我们做出 `<ButtonGroup>`,我们会结束与 `<div className="abc123" data-id="ButtonGroup">`.
>
> **Here's my problem with this approach:** 开发商可能会改变 `data-id` 内部 `ButtonGroup.js` 没想到他们无意中打破了风格 `Button.js`这两份文件之间有隐含的依赖性
>
> 有了“控制倒置”技术,这种关系是明确的。 `Button.js` 将导入 `ButtonGroup`。意外中断(如果有人删除的话)是一个更难的链接。 `ButtonGroup.js`因为进口会失败!
>
> 由于这个原因,我并不建议对大多数使用案例采用这种方法,而是希望将其纳入到寻求优化非常大应用的高级用户中.

## 工作的适当工具

styled-components 提供许多不同的工具,并发展一种直觉,供多年工作时使用。 希望这个总结能帮助你走上正轨, 但归根结底,这是随实践而来的。 不要担心,如果你不觉得 你有一个柄呢!

对于没有使用 styled-components 除此课程外,请花一些时间考虑这些替代方法与你所选择的工具的关系。 如何模拟你当前堆栈中的每一种替代品 实现类似的权衡?

回到我们开始的地方,我们的目标是了解哪些风格影响哪些要素,最终,本单元中的想法都为这一目标服务。
