# 样式生态概览

现代 JavaScript 应用有许多样式方案可选。它们的核心差异在于：样式写在哪里、CSS 何时生成、选择器如何限定作用域，以及浏览器运行时是否需要 JavaScript。

没有任何方案适合所有项目。评估工具时，应从项目约束出发：

- 默认是否限定样式作用域？
- 样式能否与拥有它的组件放在一起？
- 是否支持设计令牌和动态变体？
- CSS 在构建时生成，还是在浏览器中生成？
- 与服务端渲染及 React Server Components 如何协作？
- 团队能否可靠地调试、测试和删除样式？

## 原生 CSS

原生 CSS 指直接编写普通 `.css` 文件，不使用组件专用的样式抽象。现代 CSS 已经拥有自定义属性、嵌套、级联层、容器查询等许多过去需要预处理器才能实现的能力。

**优势**

- 无需学习额外的库 API，也没有样式运行时需要发送给浏览器。
- 适用于任何框架，也可以完全脱离框架。
- 直接使用 Web 平台，浏览器开发者工具展示的就是最终规则。
- CSS 自定义属性可以在运行时变化，并参与继承与级联。

**权衡**

- 如果项目没有引入作用域机制，选择器默认仍是全局的。
- BEM 等命名约定能降低冲突概率，但依赖团队长期保持一致。
- 样式共置和无用样式清理需要项目约定或构建工具支持。
- 在 CSS 与 JavaScript 之间共享值，通常需要自定义属性、生成文件或其他显式桥接方式。

对于规模较小、样式架构纪律明确，或框架已经提供可靠作用域机制的项目，原生 CSS 依然是很强的选择。

## Sass 与 Less

[Sass](https://sass-lang.com/) 和 [Less](https://lesscss.org/) 都是预处理器：它们扩展 CSS 语法，并在构建阶段编译成普通 CSS。

```scss
$font-stack: Helvetica, sans-serif;
$primary-color: #333;

.wrapper {
  font-family: $font-stack;

  h1 {
    font-size: 2rem;
    color: $primary-color;
  }
}
```

它们提供变量、mixin、函数、循环和嵌套等功能，仍然适合生成重复的静态 CSS，或维护已经采用这套方案的代码库。

**优势**

- 拥有强大的构建时组合与代码生成能力。
- 语法接近 CSS，容易理解。
- 生态成熟，编辑器支持广泛。

**权衡**

- 编译后的选择器仍然是全局的，除非再与 CSS Modules 等作用域方案结合。
- 预处理器变量只存在于编译阶段。它们不像 CSS 自定义属性那样能响应 DOM 状态、继承关系或运行时主题变化。
- 构建步骤和相关配置会成为项目维护成本的一部分。
- 原生 CSS 已经覆盖许多预处理器能力；如果平台本身已经解决问题，就不必额外增加抽象。

## CSS Modules

[CSS Modules](https://github.com/css-modules/css-modules) 允许 JavaScript 模块导入 CSS 文件，并通过局部作用域类名引用样式。它是构建工具约定，不是浏览器原生模块机制。

```css
/* App.module.css */
.wrapper {
  background-color: gray;
  min-height: 200px;
}

@media (min-width: 1025px) {
  .wrapper {
    font-size: 1.25rem;
  }
}
```

```jsx
// App.js
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.wrapper}>
      Hello World!
    </div>
  );
}
```

构建时，`.wrapper` 会变成类似 `.wrapper_abc123` 的生成类名，因此其他模块可以安全地使用相同的局部名称。

**优势**

- 局部作用域可以避免大多数命名冲突。
- 样式仍然是普通 CSS，可以使用媒体查询、选择器和完整的级联机制。
- `import` 在组件与其样式表之间建立了显式依赖。
- 可以结合 [PostCSS](https://postcss.org/) 完成自动添加浏览器前缀等转换。

**权衡**

- 标记和样式通常位于不同文件中。
- 动态变体仍需要切换类名、使用 data 属性、传入内联自定义属性，或建立其他 JavaScript 到 CSS 的桥梁。
- CSS Modules 解决的是作用域问题，并不自带完整的设计令牌或组件变体系统。

## 单文件组件

Vue 和 Svelte 可以在同一个组件文件中放置标记、行为和局部 CSS：

```html
<!-- Hello.vue -->
<template>
  <p>Hello World</p>
</template>

<style scoped>
  p {
    background-color: gray;
    min-height: 200px;
  }

  @media (min-width: 1025px) {
    p {
      font-size: 1.25rem;
    }
  }
</style>
```

这种方案既保留了 CSS Modules 的熟悉感，又得到框架的一等支持。作用域由框架自动处理，组件的标记与样式也能一起查看。主要代价是可移植性：语法和运行行为都属于特定框架。每个框架还会提供自己的状态传递方式，例如 [Vue 在 CSS 中使用 `v-bind()`](https://vuejs.org/api/sfc-css-features.html#v-bind-in-css)。

## styled-components

[styled-components](https://styled-components.com/) 是面向 React 的 CSS-in-JS 库。每个样式定义都会产生一个带生成类名的 React 组件：

```jsx
import styled from 'styled-components';

function App() {
  return (
    <Wrapper>
      Hello World!
    </Wrapper>
  );
}

const Wrapper = styled.div`
  background-color: gray;
  min-height: 200px;

  @media (min-width: 1025px) {
    font-size: 1.25rem;
  }
`;
```

**优势**

- 样式拥有局部作用域，并与拥有它的组件共置。
- 模板字面量中写的是真正的 CSS，可以使用选择器、媒体查询和自定义属性。
- 可以通过 prop 选择变体或向样式传入值。
- 库内置全局样式、关键帧、主题和服务端渲染等辅助能力。
- 当前版本支持 [React Server Components](https://styled-components.com/docs/advanced#react-server-components)。

**权衡**

- 应用会增加一个样式运行时和相应的规则管理逻辑。
- 服务端渲染必须使用官方支持的集成方式，确保类名和样式能一致地完成 hydration。
- 样式组件可能掩盖底层 HTML 标签，因此仍需主动检查语义化标记。
- 高度动态的插值可能生成大量不同规则；离散变体通常更适合用静态选择器或 data 属性表达。

“CSS-in-JS” 描述的是交付机制，而不是另一种样式语言。模板中写的仍然是 CSS，JavaScript 负责创建、选择并挂载最终规则。

## Emotion

[Emotion](https://emotion.sh/docs/introduction) 同时提供组件式 API 和更底层的 `css` API。它与 styled-components 的架构权衡大体相同：

- 提供局部作用域、样式共置、主题和 prop 驱动的变体；
- 如果没有构建时提取，就需要运行时；
- 最顺手的组件模式通常与框架相关；
- 服务端渲染配置必须与应用框架正确匹配。

选择 Emotion 还是 styled-components，应主要看 API、框架集成和项目已有生态，而不是容易随版本变化的细小体积差异。

## Tailwind CSS

[Tailwind CSS](https://tailwindcss.com/) 是 utility-first 框架。每个短类名通常对应少量明确的声明：

```html
<div class="relative z-10 max-w-screen-lg mx-auto">
  Hello World
</div>
```

这些类名大致对应：

```css
position: relative;
z-index: 10;
max-width: 1024px;
margin-left: auto;
margin-right: auto;
```

Tailwind 会扫描源文件，并为检测到的工具类生成 CSS。这样可以让输出集中在实际使用的工具类上，但也意味着 `` `bg-${color}-600` `` 这类动态拼接无法被可靠发现。更稳妥的做法是把不同变体映射到完整的类名字符串。

**优势**

- 工具类可以全局复用，但每个类的职责通常只是一条声明或一个设计令牌。
- 共享的间距、颜色和排版刻度有助于保持设计系统一致。
- 响应式和交互状态变体可以直接写在标记中。
- 适用于多种框架，并在构建时生成静态 CSS。

**权衡**

- 当元素需要很多工具类时，标记会变得密集。
- 团队需要学习 Tailwind 的词汇和配置模型。
- 复杂选择器或高度定制的效果有时用独立 CSS 规则更清晰。
- 重复出现的工具类组合应通过组件或有文档的抽象管理，而不是无限复制。

## 构建时 CSS-in-JS

构建时工具希望保留 CSS-in-JS 的共置体验和类型化 API，同时避免在浏览器中生成样式。

[Linaria](https://linaria.dev/) 会静态提取样式并输出 CSS 文件。

**优势**

- 浏览器中不需要样式运行时。
- 生成的 CSS 可以像普通样式表一样缓存和加载。
- API 与 styled-components 较为接近。

**权衡**

- 值必须能被静态分析；真正依赖运行时的数据仍需使用 CSS 自定义属性或内联样式。
- 编译器与框架集成可能比运行时库更复杂。
- 某些 styled-components 模式无法安全地静态提取。

其他工具也在探索相近的取舍：

- [Panda CSS](https://panda-css.com/) 静态分析源代码，并生成原子工具类和类型化 recipe。
- [Pigment CSS](https://mui.com/material-ui/migration/migrating-to-pigment-css/) 提供面向组件库和应用代码的零运行时 API。
- [Next-Yak](https://yak.js.org/) 为 Next.js 编译与 styled-components 相似的 API。

这些工具在编译器能分析的内容、变体表达方式和框架支持范围上各不相同。正式采用前，应以实际应用验证这些约束。

## 如何选择

不要先看流行度，而应先看项目约束：

1. 组件密集型应用应优先选择默认局部作用域。
2. 如果最小化客户端 JavaScript 和可预测的服务端渲染更重要，优先考虑构建时输出。
3. 如果动态组合能力和组件 API 足以抵消运行时成本，可以选择运行时库。
4. 如果团队重视受约束的设计系统，并且习惯在标记中表达样式，可以选择工具类方案。
5. 无论采用哪种工具，都要以平台 CSS 知识为核心。所有方案最终都会生成 CSS，级联、继承、布局和可访问性规则依然生效。

工具会影响开发体验和架构，但无法替代扎实的 CSS。一个团队真正理解并持续执行的方案，通常比追逐最新的库更有价值。
