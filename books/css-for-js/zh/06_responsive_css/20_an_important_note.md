# 在组件边界应用容器查询

被测量的元素与被重新设置样式的元素通常应当分开：

```html
<div class="card-shell">
  <article class="card">
    <h2>Container-aware card</h2>
    <p>This content changes layout when its shell becomes wide enough.</p>
  </article>
</div>
```

```css
.card-shell {
  container: card / inline-size;
}

.card {
  display: grid;
  gap: 1rem;
}

@container card (inline-size >= 30rem) {
  .card {
    grid-template-columns: 10rem minmax(0, 1fr);
  }
}
```

尺寸查询会设置匹配容器的后代，不能根据容器自身测得的尺寸直接重设容器本身。这种外壳模式也能把 containment 边界明确展示出来。

## 选择边界

应选择最近、且所获空间真正代表组件约束的祖先：

- Grid item 通常很适合作为内部卡片的容器。
- 如果组件还会出现在侧边栏，页面外壳就过于宽泛。
- 如果外层 padding 也属于可用空间判断，内层装饰包装器就太窄。
- 通过 portal 渲染的界面不再是触发器容器的 DOM 后代，需要在 portal 子树中另设容器。

嵌套组件可能绑定到错误祖先时，应为容器命名。不要为了“以后也许会用”而把每个元素都声明为尺寸容器；containment 会改变尺寸行为，也会让依赖关系更难理解。

## CSS-in-JS

CSS-in-JS 工具不会改变平台模型。生成的查询仍然需要一个容器祖先和一个后代目标：

```jsx
const CardShell = styled.div`
  container: card / inline-size;
`;

const Card = styled.article`
  display: grid;
  gap: 1rem;

  @container card (inline-size >= 30rem) {
    grid-template-columns: 10rem minmax(0, 1fr);
  }
`;

function ResultCard({ children }) {
  return (
    <CardShell>
      <Card>{children}</Card>
    </CardShell>
  );
}
```

如果查询没有匹配，应检查最终生成的 CSS 和真实 DOM。框架组件的嵌套不一定等于 DOM 祖先关系，portal 或条件包装器也可能改变被选中的容器。

组件应响应获配空间时使用容器查询；决定属于视口、打印环境、输入能力或用户偏好时，则继续使用媒体查询。
