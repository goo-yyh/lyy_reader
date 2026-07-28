# 高级

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/04-prettier

Pretier 是一个 *“opinionated code formatter”*它重新编制我们的代码,使之符合社区标准。

例如,假设您写下以下的位码:

```js
function myFunction( theFirstParameter, theSecondParameter, theThirdParameter )
{
  return {hi: 5}
}
```

这个代码是完全有效的,但它是以非常规的方式格式化的. 当我们通过 Pretier 运行此代码时, 我们得到以下输出 :

```js
function myFunction(
  theFirstParameter,
  theSecondParameter,
  theThirdParameter
) {
  return { hi: 5 };
}
```

当我开始使用Pretier时,我发现它有点烦人. 页:1 *liked* 我个人在间隔和格式化方面的约定 为什么这个工具会抹去我的个性?

然而,随着时间的推移,我逐渐喜欢它。 我现在认为这是绝对不可或缺的工具。 没有Pretier,我永远不想写代码.

我不同意普雷蒂埃100%的选择,但我的适应速度惊人快;过了几个星期,我不再注意到我不喜欢的东西。

普雷蒂埃已经普及 React 生态系统和生态系统之外。 大多数球队使用Pretier. 你在网上看到的代码大多已经与Pretier格式化.

虽然大多数开发者对于其格式化的选择有些不满,但是由于一个简单的真理,它变得如此流行: **consistent formatting is wonderful**即使它不完全符合你的喜好

当我现在写代码时, 我一点也不担心格式化。 相信普雷蒂埃会帮我扫荡一切

特别是在团队场合,这是惊人的。 不再审查代码要求您在此添加空格或在此插入分号 。 它可以消除一整类烦人的尼特皮克反馈.

Pretier甚至可以帮助你发现问题。 再多说一点

## 安装和设置

Pretier是一个极其灵活的工具. 有很多方法可以使用,包括作为一个 NPM 脚本。 但我最喜欢的方式是编辑级别, 自动格式化的保存。

假设你使用VS代码,第一步是安装 [official VS Code extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)。您可以通过浏览“扩展”标签(QQ + Shift + X)和搜索“ prettier ” 来做到这一点。

接下来,我们需要将Pretier设定为我们的默认物质. 通过选择首选项打开“ 设置” 标签 - > 设置, 并搜索“ formatter” 。 从下移中选择 Pretier :

![The “Default formatter” option in the VS Code settings](../../images/13_tools_of_the_trade_13_01_the_default_formatter_option_in_the_vs_code_settings.png)

您可以随时运行“ 格式” 命令 。 此操作的快捷键是 `shift` + `option` + `F` 在macOS上, `shift` + `alt` + `F` 在视窗上。

**There's an even easier option, though.** 您可以在保存文档时指示VS代码自动格式化,而不是明确运行“格式”操作。

这是您需要的设置 , 以便做到这一点:

![The “Default formatter” option in the VS Code settings](../../images/13_tools_of_the_trade_13_02_the_default_formatter_option_in_the_vs_code_settings.png)

**I strongly recommend this setting.** 一旦你习惯了 生活就容易多了

**Also, fun fact:** 这个课程平台的代码游乐场就是这样设置的! 您可以通过聚焦文本编辑器(点击代码区域内部)并点击您的平台的“保存”快捷键(QQ + S)来使用Pretier来格式化. 尝试如下: 代码应该变得更易读 :

```html
import { createRoot } from 'react-dom/client';

function MyComponent(
  {firstProp, secondProp,  thirdProp}
)
{
  return <div>Hello world!</div>}

const root = createRoot(document.querySelector('#root'))

root
  .render(<MyComponent />);
```

您也可以点击小魔杖( ) 与 Pretier 格式化 。

## 配置前置

一般来说,普雷蒂埃遵循自己的惯例,对此你无能为力. 但有一些例外。

Pretier 允许您配置诸如:

- 是否使用单项( W)
  
  '
  
  )或双(
  
  "
  
  )引经.
- 在语句结尾是否添加分号 。
- 是否在括号中添加空格( E)
  
  嗨,5号
  
  或
  
  {:
  
  ).

您可以查看完整的配置选项列表 [in the Prettier documentation](https://prettier.io/docs/en/options.html)。 您可以在 VS 代码设置中调整这些选项; 搜索“ pretter” 以过滤所有相关设置。

以下是我个人使用的设置:

```json
{
  "prettier.printWidth": 70,
  "prettier.singleQuote": true,
  "prettier.trailingComma": "es5"
}
```

## 残废的 pretier

大多数时候,Pretier通过强制使用一致的风格来帮助可读性. 有时,虽然,Pretier使事情更难阅读.

例如,我更喜欢这样格式化的嵌入式三角:

```js
const result = someVal < 0
  ? 'negative'
  : someVal > 100
    ? 'big'
    : 'normal';
```

Prettier 将强制它全部到一行,如果它符合:

```js
const result =
  someVal < 0 ? 'negative' : someVal > 100 ? 'big' : 'normal';
```

幸运的是, 我们可以有选择地逐行禁用Pretier,

```js
// prettier-ignore
const result = someVal < 0
  ? 'negative'
  : someVal > 100
    ? 'big'
    : 'normal';
```

那个 `// prettier-ignore` 注释会告诉 Prettier 不要与下一行的格式(以及随后属于同一语句的任何行)相混淆。

**This is an escape hatch.** 不该用到其他线上 如果你发现自己使Pretier伤残多次,每个文件,这表明你对自己的偏好有点太固执,而不是屈从于Pretier.

给您一个想法:在这个课程平台的代码库(~800) JavaScript/TypeScript 文件, ~50k行代码, 我使用 `prettier-ignore` 大约30次。

## 确定与Pretier的问题

当我写代码时,我不断点击"拯救"快捷键来格式化我的代码.

然而,有时代码不会格式化. "拯救"的快捷键似乎没有效果.

**This usually means there's a syntax error.** 如果Pretier无法格式化代码,则意味着代码无效 JavaScript.

结果我发现了虫子 *more quickly*因为我马上注意到 当Pretier不开火。 如果你每隔60秒撞上"拯救"的捷径,你就会永远知道你在最后一分钟内搞砸了.

Pretier也可以帮助你找到问题。 通常,我会从删除一大块代码开始, 尝试格式化。 如果成功 意味着问题在我删掉的那块之内 如果不行,我删掉另一块,再试一次
