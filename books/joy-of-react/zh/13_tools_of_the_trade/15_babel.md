# 贝贝

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/06-babel

在第一个模块中,我们看到 [JSX is transformed into plain ol’ browser-friendly JavaScript](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02-jsx)Babel是这种转变的工具。

像你或我这样的开发者很少直接使用Babel;一般使用under [boilerplates and meta-frameworks](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/08-boilerplates-and-meta-frameworks)也就是说,我们从高层次了解这些工具如何构建我们的应用是有用的. 在此课中,我们要研究巴贝尔是什么,为什么有必要.

2014年巴贝尔创建时. JavaScript 正在一个 *huge* 更新,添加许多美妙的语言特性,如 [arrow functions 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/04-arrow-functions) 和 [rest/spread 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread). 然而,当时很少有浏览器支持这些功能,因此不能真正负责任地使用它们;它们会对大多数用户造成语法错误!

核心思想是巴贝尔会采取 漂亮的现代 JavaScript 并把它变成“老学校” JavaScript所有浏览器都会正常工作

作为 React Babel的责任越来越大, 除了改造新的 JS 变成旧 JS也开始改变 JSX 进入平原 JS也能够转动 TypeScript 进入平原 JavaScript.

举个例子 假设我们写了以下代码:

```jsx
function RedP({ children }) {
  return (
    <p>
      {children}
    </p>
  );
}
```

Babel会把它变成这样:

```js
"use strict";

function RedP(_ref) {
  var children = _ref.children;
  return React.createElement("p", null, children);
}
```

在这个例子中,Babel汇编了 JSX `<p>` 标记为 `React.createElement` 打电话 也拆了那个 [object destructuring 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring),因为并非所有浏览器都支持此功能。

这常常被称为: *transpiling*我们正在编集我们的现代 JSX 代码为旧 JavaScript 可以在宽的浏览器中运行的代码.

## 现代替代办法

这些天,巴贝尔不是唯一的 JavaScript 那边的转机 您也可以在网上看到其中一些工具:

- SWC( SWC)
  
  是一种注重业绩的备选办法。 2022年(明治10年),,号,. Next.js 从Babel转到SWC under Parcel也使用SWC.  Par.
- 那个 TypeScript 编译器 tsc服务于许多与bayl相同的功能.

最终,这些工具都具有相同的目的: 将我们所写的代码转换成更古老、更方便浏览器的代码 JavaScript。由于它们“被捆绑”到 Parcel 和 Next 这样的工具上,你不需要知道正在使用哪个编译器。
