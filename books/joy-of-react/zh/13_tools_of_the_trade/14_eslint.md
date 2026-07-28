# 电子文本

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/05-eslint

ESLint是一个“linter”,一种审查我们的代码并让我们了解潜在问题的工具流派。

它所捕获的东西往往围绕着“守则组织”。 例如, ESLint 会警告您, 如果一个变量从未被使用:

```js
const a = 1;
const b = 2;
const c = 3; // Warning: 'c' is assigned a value but never used

console.log(a + b);
```

它还有助于我们抓住潜在的可用性/无障碍问题。 例如,如果我们忘记在图像标记中添加“alt”文本 React:

```jsx
function SomeComponent() {
  return (
    <img
      // Warning: img elements must have an alt prop, either with
      // meaningful text, or an empty string for decorative images
      src="/cat.jpg"
    />
  )
}
```

ESLint的配置性很强. 它带有数十条内置规则,支持社区开发的扩展. 上文关于缺失的“备选案文”案文的规则是: [jsx-a11y](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) 扩展,增加了以无障碍为重点的 ESLint 规则 JSX 文档。

一般来说,我们不需要增加/取消规则。 举例来说, Next.js 已经 [an ESLint plugin](https://nextjs.org/docs/app/building-your-application/configuring/eslint) 已完全配置出框。 如果你愿意,仍然可以修改规则,但不需要配置.

## 在这个课程平台上

几个 React- 相关ESLint规则已经启用 在这个课程平台。

当一个ESLint错误发生时,会出现一个凹凸的红色下划线,一个顶部会呈现在结果面板上方. 例如:

```html
import React from 'react';

function App() {
  return (
    <img src="https://sandpack-bundler.vercel.app/img/meerkat.jpg" />
  );
}

export default App;
```

一般来说,解决lint问题是个好主意 但如果你发现自己被干扰困扰了 你可以通过添加 `/* eslint-disable */` 到文件顶部 :

```html
/* eslint-disable */
import React from 'react';

function App() {
  return (
    <img src="https://sandpack-bundler.vercel.app/img/meerkat.jpg" />
  );
}

export default App;
```

## VS 代码扩展

虽然在终端日志中看到ESLint警告是件好事,但也可以在编辑器中了解这些问题,而我们实际上正在写代码!

为了帮助我们,我们可以安装 [official ESLint extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint). 这个扩展由微软官方维护,是一款超级固态的套件.

一旦安装了扩展,有两种方法使用:

### 移动工具提示

ESLint 信件将用黄色或红色的斜线显示 。 您可以在下划线代码上徘徊,以查看警告/错误:

![The first code example shown earlier, with a tooltip explaining that variable “c” is never used](../../images/13_tools_of_the_trade_14_01_the_first_code_example_shown_earlier_with_a_tooltip_explaining_that_variable_c_i.png)

如果您没有看到这些悬浮工具提示, 请确定启用“ 编辑器悬浮” 设置 :

![The VS Code editor settings showing the “editor hover enable” setting](../../images/13_tools_of_the_trade_14_02_the_vs_code_editor_settings_showing_the_editor_hover_enable_setting.png)

(反之,如果你发现不断的工具提示弹出令人讨厌,你可以用这个设置来禁用它们!) 这就是我个人喜欢工作的方式。 )

### 问题标签

或者,您可以用当前文件查看任何 ESLint 问题, 方法是在编辑器底部打开“ 问题” 面板 :

![Toggling the “Problems” tab under the editor, showing the same warning about the “c” variable](../../images/13_tools_of_the_trade_14_03_toggling_the_problems_tab_under_the_editor_showing_the_same_warning_about_the_c.png)

您可以通过选择切换此窗格 `View` → `Problems`,或者使用键盘快捷键(QQ + shift + M). 重击捷径,以闭之,当用之.
