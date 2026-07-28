# 安装与配置

styled-components 以 [npm 包](https://www.npmjs.com/package/styled-components)的形式发布：

```bash
npm install styled-components
```

随后在定义局部样式的组件中导入 `styled`：

```jsx
import styled from 'styled-components';

const Button = styled.button`
  padding: 0.5rem 1rem;
`;
```

## 编译器集成

不配置编译器插件也能使用 styled-components，但正确的集成可以改善调试体验和服务端渲染。开发环境中的生成类名可以包含文件名与组件名，便于从 DOM 追踪回源代码。

![启用插件前，类名主要由 NGJNT、cUCqLa 等哈希组成](../../images/04_modern_component_architecture_04_01_source_code_before_the_plugin_all_class_names_are_gibberish_like_ngjnt_or_cucqla.png)

![启用插件后，类名包含 ShoeIndex__Wrapper 等语义信息](../../images/04_modern_component_architecture_04_02_source_code_after_the_plugin_all_class_names_are_semantically_meaningful_like_shoeindex_wrapper.png)

开发环境中的类名可能类似 `ShoeIndex__Header-sc-123`，它能指向 `ShoeIndex` 文件中的 `Header` 定义。

使用 Babel 的项目可以安装官方插件：

```bash
npm install --save-dev babel-plugin-styled-components
```

然后把它加入 Babel 配置：

```json
{
  "plugins": [
    [
      "babel-plugin-styled-components",
      {
        "displayName": true,
        "ssr": true
      }
    ]
  ]
}
```

旧的 `styled-components/macro` 导入已经从当前版本中移除。应继续从 `styled-components` 正常导入，并直接配置 Babel 或框架集成。

Next.js 内置对应的 SWC 转换，可以在 `next.config.js` 中启用：

```js
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;
```

应始终按照项目实际使用的框架和 styled-components 主版本选择集成方式；不同构建工具的配置不能直接互换。

## 编辑器集成

如果编辑器不了解 tagged template，模板中的 CSS 可能只会像普通 JavaScript 字符串一样显示：

![styled-component 模板中的 CSS 没有语法高亮](../../images/04_modern_component_architecture_04_03_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

安装编辑器扩展后，可以得到正确的 CSS 语法高亮：

![styled-component 模板中的 CSS 已获得语法高亮](../../images/04_modern_component_architecture_04_04_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

同时还能获得自动补全和校验：

![styled-component 模板中的 CSS 自动补全](../../images/04_modern_component_architecture_04_05_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

VS Code 可以使用官方的 [`vscode-styled-components` 扩展](https://marketplace.visualstudio.com/items?itemName=styled-components.vscode-styled-components)。styled-components 文档还维护了一份更完整的[语法高亮集成列表](https://styled-components.com/docs/tooling#syntax-highlighting)。

## 服务端渲染

采用服务端渲染时，服务器会输出初始 HTML 以及已渲染组件所需的 CSS。因此，即使客户端 JavaScript 尚未完成 hydration，页面也能先以正确样式显示。

服务端和客户端必须生成一致的组件标识符。应优先使用框架或 styled-components 文档提供的集成方案；除非框架明确要求，否则不要自行拼装样式收集流程。

当前 styled-components 版本也支持 [React Server Components](https://styled-components.com/docs/advanced#react-server-components)。但这并不意味着客户端 API 都能直接用于服务端组件：服务端组件中没有 React context，因此 `ThemeProvider` 无法向其提供运行时上下文。需要兼容 RSC 的主题时，应采用文档中的 `createTheme()` 方案或 CSS 自定义属性。

服务端渲染、流式输出和内容安全策略的配置会随框架而异。验证时要覆盖完整生产链路，包括服务端输出、样式顺序、hydration 和客户端导航，而不能只检查开发构建。
