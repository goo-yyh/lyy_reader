# 有效使用外边距

外边距折叠有不少细节，但 margin 本身并不是错误。只要设置它的元素确实拥有与周围内容的关系，它仍然是很有价值的工具。

![Illustration of a glue stick.](../../images/02_rendering_logic_i_14_01_cute_illustration_of_a_gluestick.png)

可以把 margin 想成胶水：给可复用组件添加外边距，相当于在还不知道邻居是谁时，就提前给它涂上了胶。

## 让可复用叶子组件保持中立

假设一个媒体组件总是自带外部间距：

```jsx
function VideoClip({ src }) {
  return (
    <video
      controls
      src={src}
      style={{ marginBlock: 32 }}
    />
  );
}
```

它放在文章里也许正合适，但同一条 margin 到了紧凑画廊、通栏首屏或多个片段无缝排列的条带中，就会变成负担。叶子组件并不知道自己将被放进哪种布局。

更好的做法是让叶子负责自身固有外观，而不是外部位置：

```jsx
function VideoClip({ src, className }) {
  return (
    <video
      controls
      src={src}
      className={className}
    />
  );
}
```

现在包含它的上下文可以决定外部关系：

```jsx
<VideoClip
  src="/clips/demo.mp4"
  className="article-media"
/>
```

```css
.article-media {
  display: block;
  max-inline-size: 100%;
  margin-block: 2rem;
}
```

接受 `className` 是一种逃生口；`style` prop、文档化的变体或包装元素也可以承担同样职责。关键边界在于所有权：调用方知道组件将被放在哪里。

## 让父元素负责重复间距

父元素排列一组同级内容时，`gap` 可以直接表达它们之间的关系：

```jsx
function Stack({ children, gap = '1rem' }) {
  return (
    <div
      className="stack"
      style={{ '--stack-gap': gap }}
    >
      {children}
    </div>
  );
}
```

```css
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--stack-gap);
}
```

```jsx
<Stack gap="1.5rem">
  <p>Introduction</p>
  <VideoClip src="/clips/demo.mp4" />
  <p>Explanation</p>
</Stack>
```

这种做法有几个好处：

- 间距只出现在子元素**之间**，不会出现在容器边缘。
- Flex/Grid 的 `gap` 不会折叠。
- 一个父元素统一控制整体节奏。
- 调整顺序或按条件移除某个子元素时，不会留下游离的外边距。

如果不适合把父元素切换为 Flexbox 或 Grid，普通流堆叠仍然可以集中管理 margin 策略：

```css
.prose > * {
  margin-block: 0;
}

.prose > * + * {
  margin-block-start: 1rem;
}
```

只有前面还有另一个直接子元素的项目，才会取得起点外边距。第一个子元素没有外部起点间距，最后一个子元素没有外部结束间距，规则由父元素统一拥有。

## 根据间距所有权选择工具

空间属于一个组件内部时，使用 **padding**：

```css
.card {
  padding: 1.5rem;
}
```

Flex、Grid 或多列父元素负责子元素之间的规律间距时，使用 **gap**：

```css
.toolbar {
  display: flex;
  gap: 0.75rem;
}
```

某个盒子在特定周围环境中确实需要分隔时，使用 **margin**：

```css
.article > .callout {
  margin-block: 2rem;
}
```

上下文选择器让所有权一目了然：这是文章中的 callout 间距，而不是所有 callout 在任何地方都无条件作出的承诺。

## 避免靠抵消管理间距

下面的模式很脆弱：

```css
.component {
  margin: 2rem;
}

.special-layout .component {
  margin: 0;
}
```

每一种新布局都必须知道如何撤销组件的假设。只为抵消未知正外边距而添加负外边距，也会产生同样的耦合。

应当优先让组件保持中立，再在组合位置选择间距。负外边距仍然适合有意的重叠或边缘对齐；需要避免的是把它当作没有解释的修正值。

## 练习

下面这个可复用提示既会出现在文章正文，也会出现在紧凑侧栏中：

```jsx
function Alert({ children }) {
  return (
    <aside style={{ marginBlock: 24 }}>
      {children}
    </aside>
  );
}
```

重构它，让提示本身保持中立，由两个父元素分别控制自己的节奏。

### 解答

先从叶子组件移除外部间距，并接受一个 class：

```jsx
function Alert({ children, className }) {
  return (
    <aside className={className}>
      {children}
    </aside>
  );
}
```

然后在组合组件的位置定义间距：

```css
.article {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
```

同一个 Alert 现在可以参与两种布局，不需要覆盖规则。它的内部 padding、颜色和 border 仍然可以属于 `Alert`；只有外部关系移到了父元素。
