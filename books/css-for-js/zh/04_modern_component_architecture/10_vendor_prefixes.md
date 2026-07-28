# 供应商前缀

Source: https://courses.joshwcomeau.com/css-for-js/03-components/09.01-vendor-prefixes

以前,血流成河很常见 CSS 带有供应商前缀的属性/值。 例如,在早期, Flexbox我们必须写:

```css
.flex-wrapper {
  /* Supported in Safari and other webkit browsers: */
  display: -webkit-flex;
  /* Supported in Internet Explorer: */
  display: -ms-flexbox;
  /* Supported in all other browsers: */
  display: flex;
}
```

这是一个很大的痛 屁股, 所以我们建造了工具 来解决我们的问题。 CSS 预处理器喜欢 Sass 将自动增加这些重复声明。 我们会写 `display: flex`,工具将生成其余。

styled-components 在引擎盖下使用名为Stylis的预处理器,Stylis也为我们生成这些销售商前缀. 因此,这不是我们历史上必须处理的问题。

**However, starting in styled-components v6, vendor prefixes are disabled by default.**

我能理解他们的推理 如今,卖家前缀更不常见, CSS 特性以任何供应商前缀发布。 这是过去的事情 我们可以通过排除这些基本不必要的前缀 来缩小我们的捆绑。

不幸的是,仍有一些财产需要供应商前缀才能正确工作。 例如, [backdrop-filter property](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.03-backdrop-filters) (模块9中的讨论)当我们排除供应商前缀时,支持率从97%下降到85%。

我们最好能选择 *which* 但Stylis并没有提供任何颗粒性, 我个人认为,

我们如何选择销售商前缀:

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

这个标签应该像其它上下文提供者一样 包围整个应用程序 。

这个改变是针对课程平台上所有游乐场的,
