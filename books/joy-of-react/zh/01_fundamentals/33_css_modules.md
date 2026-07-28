# CSS Modules

CSS Modules 会把类名限制在声明它的文件内。它是构建工具提供的能力，不是浏览器原生 CSS 功能。

假设 `Sidenote` 组件使用下面的标记：

```jsx
function Sidenote({ title, children }) {
  return (
    <aside>
      <h3>{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
```

对应样式表可以使用简短、聚焦于职责的名称：

```css
/* Sidenote.module.css */
.wrapper {
  padding: 1rem;
  border-inline-start: 4px solid hsl(250deg 80% 60%);
}

.title {
  margin-block: 0 0.5rem;
}
```

导入模块后，会得到从源码局部名称到生成名称的映射：

```jsx
import styles from './Sidenote.module.css';

function Sidenote({ title, children }) {
  return (
    <aside className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <p>{children}</p>
    </aside>
  );
}
```

从概念上看，`styles` 类似：

```js
{
  wrapper: "_components_Sidenote_module__wrapper",
  title: "_components_Sidenote_module__title",
}
```

具体生成的字符串属于实现细节。开发构建通常保留可读的文件名和类名；生产构建可能使用哈希或更短的标识符。构建工具会同时改写 CSS 选择器和导入映射，使两者始终一致。

## 局部作用域的价值

两个文件可以都声明 `.wrapper`，而不会意外为对方的元素添加样式：

```text
Sidenote.module.css  ->  .Sidenote_wrapper_a1b2
Dialog.module.css    ->  .Dialog_wrapper_c3d4
```

局部作用域能消除大多数全局命名冲突，但不会自动解决所有 CSS 架构问题：

- 一个元素同时接收多个生成类时，层叠规则仍然生效。
- 全局选择器、reset、自定义属性和 `:global(...)` 规则仍需明确归属。
- 源码类名仍应向维护者说明它在当前组件中的职责。
- 生成名称只在当前工具配置下稳定；应用逻辑和测试不应硬编码它们。

## 导入变量的命名

`styles` 只是本地 JavaScript 变量，也可以命名为 `classes`、`css` 或其他名称：

```js
import classes from './Sidenote.module.css';
```

项目内保持一种约定即可。模块导出的键来自局部类名，值则是构建工具生成的选择器。

## 工具链边界

CSS 最终如何送入浏览器取决于框架和构建模式。开发服务器可能注入 `<style>` 元素，生产构建则可能把 CSS 提取成独立文件。应把“模块导入”和“局部作用域”视为稳定契约；若要依赖输出文件名、哈希规则、组合语法或服务端渲染行为，应查阅当前工具的文档。
