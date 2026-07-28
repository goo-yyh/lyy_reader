# 安装和设置

Source: https://courses.joshwcomeau.com/css-for-js/03-components/04-setup

## (备选课程)

styled-components 是一个专门的工具, 我们可以做一些事情来改进我们写它的经验。 本文章涵盖如何安装和运行,如何优化开发者体验!.

说清楚,如果你想用的话,这个课中包含的东西是有用的 styled-components 在自己的项目。 *This information isn't necessary for completing the exercises and workshops in this course.*

## 安装

styled-components 是一个 [NPM package](https://www.npmjs.com/package/styled-components)。您可以通过运行安装它 :

```bash
npm install styled-components
```

如果你不熟悉的话 NPM您可以读取关于 [getting set up with Node and React](https://courses.joshwcomeau.com/css-for-js/guides/installing-node-and-react)

## Babel 插件

当你写一个 styled component,运行时间将把这个组件变成一个 CSS 随机生成名称的类, 如 `.a5gsgpzvq`正如你可能想象的,这可能会有点令人沮丧 当你在元素的窗帘里 和试图匹配一个 HTML 元素及其源组件。

为了让生活变得更容易, styled-components 团队还发布了一个 Babel 插件,该插件在开发中选择了意义深远的类名(由于性能原因,行为在生产上并没有改变).

![Source code before the plugin: all class names are gibberish, like NGJNT or cUCqLa](../../images/04_modern_component_architecture_04_01_source_code_before_the_plugin_all_class_names_are_gibberish_like_ngjnt_or_cucqla.png)

![Source code after the plugin: all class names are semantically meaningful, like ShoeIndex__Wrapper](../../images/04_modern_component_architecture_04_02_source_code_after_the_plugin_all_class_names_are_semantically_meaningful_like_shoeindex_wrapper.png)

类别名称的结构安排如下: `Filename_componentName-hash`因此,如果 HTML 这是 `<header class="ShoeIndex__Header-sc-123">`你可以寻找 `const Header` 内部 `ShoeIndex.js`.

如果您可以访问您的项目的构建工具( 如 Webpack), 插件可以与其他 Babel 插件一起安装 。

如果使用的话 [Create React App](https://github.com/facebook/create-react-app),该构建配置将被隐藏,除非您退出。 那个 styled-components 团队覆盖了您, 但是: 您可以使用 Babel 插件 *without ejecting* 用这个诡计

首先,将插件安装为 dev 依赖 :

```bash
npm install --save-dev babel-plugin-styled-components
```

在你身边 React 应用程序,修改所有导入以匹配以下内容:

```jsx
// From this:
import styled from 'styled-components';

// ...to this:
import styled from 'styled-components/macro';
```

通过从宏导入来获得 Babel 插件的好处,而不需要弹出,或者用构建配置大惊小怪.

这样做是因为创建 React 应用程序支持 [Babel macros](https://github.com/kentcdodds/babel-plugin-macros)。其他锅炉/启动器可能不支持它,因此这种伎俩默认可能行不通。

## 编辑集成

styled-components 使用标记的模板文字进行工作。 默认情况下, 这意味着您的风格会被像其它字符串一样对待 : 一个坚实的,无生命的颜色 :

![Screenshot of a code snippet with zero syntax highlighting within the styled-component string](../../images/04_modern_component_architecture_04_03_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

幸运的是,编辑集成的存在! 这意味着你可以有适当的 CSS 语法在使用时突出显示 styled-components:

![Screenshot of a code snippet with zero syntax highlighting within the styled-component string](../../images/04_modern_component_architecture_04_04_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

也不仅仅是语法高亮:你也会得到适当的自动完成,

![Screenshot of a code snippet with zero syntax highlighting within the styled-component string](../../images/04_modern_component_architecture_04_05_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

我个人使用VS代码(可以全心全意推荐) [the official `vscode-styled-components` plugin](https://marketplace.visualstudio.com/items?itemName=styled-components.vscode-styled-components)但是,大多数受欢迎的IDE都存在一体化。 最新名单请查看 [the official list of resources](https://styled-components.com/docs/tooling#syntax-highlighting).

## 服务器侧渲染

我用这个 styled-components 在我的博客上, [joshwcomeau.com](https://www.joshwcomeau.com/).

这里有些酷:看看我禁用时会发生什么 JavaScript,并尝试访问它:

虽然我残疾了 JS,大部分网站仍然有效*. 所有的风格仍然出现!

这怎么可能? 我们了解到 styled-components 运行 *in-browser*,并生成飞行课。

styled-components 已经 **server-side rendering support**,这意味着初始 HTML/CSS 是预先生成的。 我的博客使用 Next.js也就是说,我可以再走一步, 做所有这些工作 当我建造这个网站。

从某种意义上说,这就像 Sass 我可以预先编译所有 HTML 和 CSS 在我部署现场之前! 更厉害,虽然,因为它 *also* 在浏览器中运行。 我可以做动态的东西 否则是不可能的。

学习如何融合 styled-components 进入您的 SSR 过程超出了本课程的范围,将取决于您所使用的元框架。

> styled-components 和 React 服务器组件
>
> 你可能听说过 styled-components 与 React 19号或 Next.js这并非完全正确, *is* 使用 styled-components 与 Next.js.
>
> 在博客文章中,
>
> - CSS 输入 React 服务器组件
