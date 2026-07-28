# 浏览器厂商前缀

过去，浏览器经常把实验性 CSS 放在引擎专用前缀之后发布。早期 Flexbox 代码有时需要同时包含几代语法：

```css
.flex-wrapper {
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}
```

无前缀的标准声明放在最后，这样理解标准语法的浏览器会采用它；旧浏览器则可以回退到自己认识的前缀形式。

现代 CSS 功能通常会在标准制定和浏览器实验完成后直接以无前缀形式发布。旧代码以及少量平台专用或尚未标准化的功能中仍能看到前缀，但不应靠猜测手工添加。

## 自动执行兼容策略

对于静态样式表，可以使用 [Autoprefixer](https://github.com/postcss/autoprefixer)，根据项目的 Browserslist 目标添加或移除前缀。Sass 本身不会替项目决定浏览器兼容范围；实际构建流程中通常会再结合 PostCSS 和 Autoprefixer。

自动化有两个好处：

- 输出与明确的浏览器支持策略保持一致；
- 目标列表变化后，已经不需要的前缀会自动消失。

关键视觉行为仍应在项目支持的最旧浏览器中实测。前缀只能让某条声明被解析，不能保证不同浏览器拥有完全一致的渲染结果或可访问性。

## styled-components

styled-components 使用 Stylis 处理 CSS。从 styled-components v6 开始，浏览器前缀默认关闭。如果项目仍需要 Stylis 生成的前缀，可以在应用边界启用：

```jsx
import { StyleSheetManager } from 'styled-components';

function App() {
  return (
    <StyleSheetManager enableVendorPrefixes>
      {/* Entire application here */}
    </StyleSheetManager>
  );
}
```

`StyleSheetManager` 应包住需要添加前缀的 styled-components 子树。全局启用最简单，但也可能输出项目所支持浏览器已经不再需要的声明。

应根据三类证据作出决定：

1. 项目文档中明确的浏览器支持矩阵；
2. 实际使用 CSS 功能的当前兼容数据；
3. 在代表性浏览器和设备上的测试结果。

不要因为某个前缀出现在旧代码片段里就永久保留它。只有当它仍服务于产品承诺支持的浏览器时，才有继续存在的价值。
