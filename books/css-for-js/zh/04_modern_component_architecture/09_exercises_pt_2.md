# 练习：第 2 部分

这一组练习在前面的迁移基础上，加入全局样式和动态变体。

## 画框

使用 [`createGlobalStyle`](https://styled-components.com/docs/api#createglobalstyle) 转换全局 `body` 规则，并把画框专用类转换成局部样式组件。

```jsx
function App() {
  return (
    <>
      <main className="gallery">
        <figure className="frame">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="A quiet landscape"
          />
          <figcaption>
            Evening Study
          </figcaption>
        </figure>
      </main>
    </>
  );
}
```

```css
body {
  margin: 0;
  background: hsl(35deg 35% 90%);
  font-family: Georgia, serif;
}

.gallery {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 2rem;
}

.frame {
  width: min(100%, 28rem);
  margin: 0;
  padding: 1rem;
  border: 0.75rem solid hsl(30deg 25% 25%);
  background: white;
  box-shadow: 0 1rem 2rem
    hsl(30deg 20% 10% / 0.2);
}

.frame img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.frame figcaption {
  margin-top: 0.75rem;
  text-align: center;
}
```

`body` 规则应放入 `GlobalStyles`，其余规则分别由 `Gallery` 和 `Frame` 拥有。`<GlobalStyles />` 只需在应用内容旁渲染一次。

### Fragment 为什么有用

React 组件必须返回一个表达式。Fragment 可以把多个兄弟节点组合起来，却不会额外创建 DOM 元素：

```jsx
function App() {
  return (
    <>
      <GlobalStyles />
      <Gallery />
    </>
  );
}
```

当 Fragment 不需要 prop 或 key 时，可以使用简写 `<>...</>`。如果需要 key 或其他受支持的 Fragment prop，则使用显式的 [`<Fragment>` 写法](https://react.dev/reference/react/Fragment)。

## 图标按钮

把下面的类转换成 styled-components。动态尺寸可以使用 transient `$size` prop，也可以使用 CSS 自定义属性；无论采用哪种方式，都要把可访问名称保留在真正的按钮元素上。

```jsx
function IconButton({
  label,
  size = 40,
  children,
  ...delegated
}) {
  return (
    <button
      {...delegated}
      className="icon-button"
      aria-label={label}
      style={{ '--button-size': `${size}px` }}
    >
      <span
        className="icon"
        aria-hidden="true"
      >
        {children}
      </span>
    </button>
  );
}
```

```css
.icon-button {
  display: inline-grid;
  width: var(--button-size);
  height: var(--button-size);
  padding: 0;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: hsl(220deg 15% 20%);
  color: white;
  cursor: pointer;
}

.icon-button:hover {
  background: hsl(220deg 15% 30%);
}

.icon-button:focus-visible {
  outline: 3px solid hsl(210deg 90% 60%);
  outline-offset: 3px;
}

.icon-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.icon {
  display: block;
  width: 60%;
  height: 60%;
}
```

验收标准：

- 展开 `...delegated` 后，仍应支持 `onClick`、`disabled` 等按钮 prop；
- 底层元素必须继续使用 `<button>`；
- `aria-label` 已提供可访问名称，因此图标应通过 `aria-hidden` 对辅助技术隐藏；
- hover、focus-visible 和 disabled 行为应能分别测试；
- 改变 `size` 时，不应在渲染过程中创建新的组件定义。
