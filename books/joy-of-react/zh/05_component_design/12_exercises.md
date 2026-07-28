# 练习：多态列表

构建一个 `List` 组件，使其既能渲染无序列表（`<ul>`），也能渲染有序列表（`<ol>`）。

从一个始终渲染无序列表的组件开始：

```jsx
import styles from './List.module.css';

function List({
  children,
  ...listProps
}) {
  return (
    <ul
      {...listProps}
      className={styles.list}
    >
      {children}
    </ul>
  );
}

export default List;
```

## 要求

- 支持 `as` 属性，并且只允许 `'ul'` 与 `'ol'` 两个值。
- 默认使用 `'ul'`。
- 在 JavaScript 运行时拒绝不支持的元素类型。
- 委托原生列表属性与事件。
- 在保留内置 CSS 类的同时，接受额外的 `className`。
- 在 React 19 中，把 ref 传给所选的原生列表元素。
- 保持列表语义完整：直接内容应为列表项。

## 解答

```jsx
import styles from './List.module.css';

const VALID_TAGS = new Set(['ul', 'ol']);

function List({
  ref,
  as: Tag = 'ul',
  className = '',
  children,
  ...listProps
}) {
  if (!VALID_TAGS.has(Tag)) {
    throw new Error(
      `Invalid List element "${Tag}". ` +
      'Expected "ul" or "ol".'
    );
  }

  const appliedClassName = [
    styles.list,
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      {...listProps}
      ref={ref}
      className={appliedClassName}
    >
      {children}
    </Tag>
  );
}

export default List;
```

对象解构会读取 `as` 属性，并将它重命名为首字母大写的 `Tag` 变量。大写形式会让 JSX 对变量求值，而不是生成字面量 `<tag>` 元素。

允许列表可以阻止组件渲染不符合列表专用契约的元素。原生属性继续委托，`className` 与 `ref` 则会被显式处理。

```jsx
function Instructions() {
  return (
    <section>
      <List aria-label="Required tools">
        <li>Text editor</li>
        <li>Web browser</li>
      </List>

      <List
        as="ol"
        aria-label="Setup steps"
        className="setup-steps"
      >
        <li>Install dependencies</li>
        <li>Start the development server</li>
        <li>Open the application</li>
      </List>
    </section>
  );
}
```

CSS 可以改变标记与布局，但最终渲染的 `<ul>`、`<ol>` 和 `<li>` 元素仍会向浏览器与辅助技术传达列表结构。

## TypeScript 变体

可以使用可辨识联合，把每个 `as` 值与相应的原生属性和 ref 关联起来：

```tsx
type UnorderedListProps =
  React.ComponentPropsWithRef<'ul'> & {
    as?: 'ul';
  };

type OrderedListProps =
  React.ComponentPropsWithRef<'ol'> & {
    as: 'ol';
  };

type ListProps =
  | UnorderedListProps
  | OrderedListProps;
```

这样既能在编译时捕获不支持的标签，也能让有序列表获得 `HTMLOListElement` ref，而不是 `HTMLUListElement` ref。

## 更窄的替代方案

当组件恰好只有两种变体时，布尔值可以用更少的灵活性表达同一个决策：

```jsx
function List({
  ref,
  ordered = false,
  className = '',
  children,
  ...listProps
}) {
  const Tag = ordered ? 'ol' : 'ul';
  const appliedClassName = [
    styles.list,
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      {...listProps}
      ref={ref}
      className={appliedClassName}
    >
      {children}
    </Tag>
  );
}
```

对这个组件而言，`ordered` 容易理解，也不可能接收到无效元素名。`as` 形式更便于扩展，并且符合许多基础组件 API 的惯例。应选择能够准确描述允许变体的更小契约。
