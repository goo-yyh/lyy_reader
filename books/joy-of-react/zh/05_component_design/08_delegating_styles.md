# 设计样式覆盖能力

可复用组件需要明确的样式契约。目标既不是无限定制，也不是完全封闭，而是暴露能够覆盖合理变化的最小稳定 API。

在不同抽象层级上，下面三种方式各有适用场景。

## 语义化样式属性与设计令牌

组件可以暴露命名清晰的视觉选项，再将它们转换为 CSS 自定义属性：

```jsx
function Slider({
  id,
  label,
  handleSize,
  accentColor,
  style,
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  const sliderStyle = {
    '--slider-handle-size': handleSize,
    '--slider-accent-color': accentColor,
    ...style,
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        type="range"
        className={styles.slider}
        style={sliderStyle}
      />
    </div>
  );
}
```

调用者使用的是组件自身的语义词汇，而不需要了解内部选择器：

```jsx
<Slider
  label="Volume"
  min={0}
  max={100}
  handleSize="1.25rem"
  accentColor="rebeccapurple"
/>
```

组件样式表可以消费这些令牌，并提供回退值：

```css
.slider {
  accent-color:
    var(--slider-accent-color, royalblue);
}

.slider::-webkit-slider-thumb {
  width: var(--slider-handle-size, 1rem);
  height: var(--slider-handle-size, 1rem);
}

.slider::-moz-range-thumb {
  width: var(--slider-handle-size, 1rem);
  height: var(--slider-handle-size, 1rem);
}
```

这种方式能提供容易发现且受约束的 API，适合设计系统只允许少量既定变化的场景。代价在于维护成本：每支持一种新变化，都需要增加属性或令牌。

## `className` 与 `style` 扩展出口

低层基础组件通常需要更广泛的定制能力。应保留组件自身的样式类，并合并调用者传入的类名：

```jsx
function Slider({
  id,
  label,
  className = '',
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;
  const appliedClassName = [
    styles.slider,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.wrapper}>
      <label htmlFor={appliedId}>
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        type="range"
        className={appliedClassName}
      />
    </div>
  );
}
```

调用者现在可以在不复制滑块行为的前提下创建专门用法：

```jsx
<Slider
  label="Volume"
  className={styles.verticalSlider}
/>
```

```css
.verticalSlider {
  block-size: 10rem;
  writing-mode: vertical-lr;
  direction: rtl;
}
```

这个扩展出口可以避免不断增长的外观属性列表，并支持媒体查询、交互状态、容器查询以及未来的 CSS 能力。它也更容易被用来突破设计系统，因此应明确记录允许的定制范围。

可选的 `style` 属性可以按照上一课的方式进行合并。它适合运行时计算出的值，而 `className` 通常更适合伪类、响应式规则和可复用主题。

类名的排列顺序并不控制 CSS 优先级。应有意识地设计选择器、层叠层或样式表加载顺序，让调用者的覆盖行为保持可预测。

## 多部分组件

单个 `className` 只能作用于一个元素。如果组件包含多个有意义的部分，应暴露命名插槽，而不是泄漏内部选择器：

```jsx
function Field({
  id,
  label,
  classes = {},
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;

  return (
    <div
      className={[
        styles.root,
        classes.root,
      ].filter(Boolean).join(' ')}
    >
      <label
        htmlFor={appliedId}
        className={[
          styles.label,
          classes.label,
        ].filter(Boolean).join(' ')}
      >
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        className={[
          styles.input,
          classes.input,
        ].filter(Boolean).join(' ')}
      />
    </div>
  );
}
```

```jsx
<Field
  label="Search"
  classes={{
    root: styles.searchRoot,
    input: styles.searchInput,
  }}
/>
```

插槽名称会成为公共 API 的一部分，因此应描述稳定的语义结构，而不是偶然形成的标记细节。当调用者不仅需要定制属性，还需要替换结构时，更高级的组件库可能会暴露 `slotProps`、渲染属性或无样式基础组件。

## 选择合适的 API

- 当允许的变化较少、稳定且受设计系统约束时，使用语义化属性或设计令牌。
- 当低层基础组件必须适应无法预知的上下文时，增加 `className`，并视需要支持 `style`。
- 对多元素组件中的稳定部分使用命名插槽。
- 当调用者需要控制结构时，使用组合模式或无样式基础组件。

这些方式可以共存。一个健壮的组件可以同时提供便捷的 `size="large"` 变体、用于主题值的 CSS 令牌，以及用于特殊布局的 `className` 扩展出口。
