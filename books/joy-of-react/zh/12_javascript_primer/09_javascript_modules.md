# JavaScript 模块

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/07-javascript-modules

长久以来, JavaScript 没有内置模块系统。

在早期,我们写了 JavaScript 程序进入 `.js` 文件,然后通过 `<script>` 标签在我们的 HTML 文档。 这很好,但这意味着每个脚本都共享同样的环境;在一个文件中宣布的变量可以在另一个文件中访问。 有点乱

2009-2010年前后发明了若干第三方解决方案。 最受欢迎的是RequestJS和CommonJS. 常见的JS是 `module.exports` 你在后端可能见过的东西 Node..js代码。

不过,从2010年代中期开始, JS 拥有自己的本土模块系统! 而且这很酷。

## 基本前提

当我们与一个 JS 模块系统,每个文件成为"模块". 模块是 JavaScript 文件可以包含一个或多个导出。 我们可以把代码从一个模块拉到另一个模块 `import` 语句。

如果我们不从一个模块中导出一块数据,它就不会在任何其他模块中可用. 在模块之间分享任何东西的唯一途径是通过进出口。

除了我们在代码库里写的代码之外,我们还可以导入第三方模块,比如 React.

这个相当复杂的系统的好处是,万物都是默认孤立的. 我们必须走出我们的方法,在模块之间分享数据。 进出口是模块之间的"桥梁",通过战略定位,我们可以使复杂的程序更容易解释.

## 命名出口

每个文件可以定义一个或多个命名导出 :

在这种情况下,我们 `data.js` 模块使用 `export` 制作数据的关键词, `significantNum`,可供其他文件使用。

我们也在输出一个功能, `doubleNum`。我们可以导出任何 JavaScript 数据类型,包括函数和类别。

在我们的主文件中, `index.js`我们正在进口这两个出口:

```js
import { significantNum, doubleNum } from './data';
```

在卷曲的牙套里,我们列出我们想要带入的每一份进口品,按名称列出. 我们不用进口 *all* 出口,我们可以选择 我们所需要的。

结尾的弦 `'./data'`,是模块的路径。 我们被允许省略 `.js` 使用时的后缀 React 构建工具(讨论于 [Tools of the Trade](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/07-webpack) 参考模块)。

模块系统使用Linux风格的相对路径系统来定位模块. 一个点, `.`,指同一目录。 两个点, `..`,指父目录。 如果你对这个系统不熟悉,就看看这个 [quick primer](https://www.computerhope.com/jargon/num/dotdot.htm#:~:text=1.,output%20from%20the%20ls%20command.).

### 导出语句

通常在被宣布时,出口变量,比如:

```js
export const significantNum = 5;
```

也可以使用 s的括号输出先前声明的变量,例如:

```js
const significantNum = 5;

export { significantNum };
```

奇怪的是,这种语法是相当罕见的——我最近才得知可以这样做! 当涉及到命名出口时,在申报时就直接出口更常见.

我们还可以出口功能 当他们宣布,像这样:

```js
// Produces a named export called `someFunction`:
export function someFunction() { /* ... */ }
```

### 重新命名进口

有时,我们会遇到命名 碰撞与命名的进口:

```js
import { Wrapper } from './Header';
import { Wrapper } from './Footer';
// 🚫 Identifier 'Wrapper' has already been declared.
```

之所以发生这种情况,是因为被命名的出口不必是全球独有的. 这对双方都是完全有效的 `Header` 和 `Footer` 使用同一名称:

```jsx
// Header.js
export function Wrapper() {
  return <header>Hello</header>;
}
```

```jsx
// Footer.js
export function Wrapper() {
  return <footer>World</footer>;
}
```

我们可以重新命名进口 与 `as` 关键字 :

```js
import { Wrapper as HeaderWrapper } from './Header';
import { Wrapper as FooterWrapper } from './Footer';
// ✅ No problems
```

在本单元范围内, `HeaderWrapper` 将提及 `Wrapper` 函数导出于 `/Header.js` 模块。 同样, `FooterWrapper` 将提及 *other* `Wrapper` 导出自 `/Footer.js`.

## 默认导出

另有一种出口类型 JS 模块: *default export*.

举个例子:

```html
const magicNumber = 100;

export default magicNumber;
```

当涉及违约出口时,我们总是出口 *expression*:

```js
// ✅ Correct:
const hi = 5;
export default hi;

// 🚫 Incorrect
export default const hi = 10;
```

每个 JS 模块仅限于单个默认导出。 例如,这是 *invalid*:

```js
const hi = 5;
const bye = 10;

export default hi;
export default bye;
// 🚫 SyntaxError: Too many default exports!
```

进口默认出口时,我们不使用尖括号:

```js
// ✅ Correct:
import magicNumber from './data';

// 🚫 Incorrect:
import { magicNumber }  from './data';
```

当我们导入默认输出时,我们可以随意命名它;它不需要匹配:

```js
// ✅ This works
import magicNumber from './data';

// ✅ This also works!
import helloWorld from './data';
```

其中许多分歧可能看起来是武断的或令人困惑的,但它们都源于这一事实: **Every module can have multiple named exports, but only a single default export.**

例如,我们需要在导入一个 *named* 输出, 因为我们需要指定我们要的导出 ! 但是,由于只有一个默认出口,我们可以随意命名,没有模糊之处.

## 何时使用

既然我们已经涵盖了有关命名和默认出口的基本问题,你可能会问:我何时应该使用每种类型?

事实上,这是一个没有客观的“正确”答案的问题。 所有事情都是为了挑选一个适合你的大会

例如,让我们假设我们有一个文件,它持有一堆主题常数(颜色和大小以及字体等等). 我们可以这样安排:

```html
const THEME = {
  colors: {
    red: 'hsl(333deg 100% 45%)',
    blue: 'hsl(220deg 80% 40%)',
  },
  spaces: [
    '0.25rem',
    '0.5rem',
    '1rem',
    '1.5rem',
    '2rem',
    '4rem',
    '8rem',
  ],
  fonts: {
    default: '"Helvetica Neue", sans-serif',
    mono: '"Fira Code", monospace',
  },
}

export default THEME;
```

或者,我们可以使用命名出口:

```html
export const COLORS = {
  red: 'hsl(333deg 100% 45%)',
  blue: 'hsl(220deg 80% 40%)',
};

export const SPACES = [
  '0.25rem',
  '0.5rem',
  '1rem',
  '1.5rem',
  '2rem',
  '4rem',
  '8rem',
];

export const FONTS = {
  default: '"Helvetica Neue", sans-serif',
  mono: '"Fira Code", monospace',
}
```

我们可以使用一个单一的"分组"默认出口,或者使用许多单个命名的出口. 这两个选项都是完全有效的.

以下是我所喜欢的公约,不过: 如果一个文件有一个明显的"主"的事情,我把它当作默认的导出. 辅助物,如助手和元数据,可以使用命名导出来输出.

例如,a React 可以这样设置组件:

```js
// components/Header.js
export const HEADER_HEIGHT = '5rem';

function Header() {
  return (
    <header style={{ height: HEADER_HEIGHT }}>
      {/* Stuff here */}
    </header>
  )
}

export default Header;
```

此 Header.js 文件的主要“ 东西” 是 `Header` 组件,从而使用默认导出。 其他任何东西都会使用命名的出口.
