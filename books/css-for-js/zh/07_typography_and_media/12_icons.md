# 图标

SVG 是界面图标的默认格式。它保存形状而不是固定像素网格，可以清晰缩放，并能继承 CSS 颜色，也不需要下载一整套映射到无关字符的字体。

```svg
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M5 12h14M13 6l6 6-6 6"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
```

`viewBox` 定义内部坐标系，CSS 控制显示尺寸。`currentColor` 会让图标跟随元素计算后的 `color`，包括悬停、禁用和高对比度状态。

## 交付方式

### 内联 SVG 或组件

内联会让 CSS 可以访问 SVG 属性和子形状：

```html
<a class="action" href="/next">
  <span>Next chapter</span>
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
</a>
```

需要 `currentColor`、动画或组件属性的小型界面图标很适合这种方式。大量重复一个大型内联图形会增加 HTML 体积，此时共享文件或精灵图可能更合适。

### 外部 SVG 图像

```html
<img src="/icons/diagram.svg" alt="Checkout has three steps" />
```

外部图像可以独立缓存，其内部结构也与页面隔离。页面通常无法用 `currentColor` 修改其中的路径。它的 `alt` 遵循普通图像的同一套规则。

### SVG 精灵图

```html
<svg class="icon" aria-hidden="true">
  <use href="/icons/sprite.svg#arrow-right"></use>
</svg>
```

精灵图可以集中保存重复符号。应在所有受支持浏览器中测试外部 `<use>`、CSS 继承和构建流程。每个被引用的符号仍需要稳定的 `viewBox`。

### 为什么不优先使用图标字体

图标字体会把图片映射到文本字符，可能带来以下问题：

- 加载期间暴露无意义的回退字母；
- 如果没有正确隐藏，会被当作文字朗读；
- 继承文字抗锯齿和字体加载行为；
- 难以制作多色图形和逐路径样式；
- 一次字体请求失败会让许多控件同时失去图标。

只有迁移成本足以证明合理时，才保留既有图标字体。新界面通常应从 SVG 开始。

## 无障碍名称

真正的问题不是“这个形状像什么”，而是“必须传达什么信息或操作”。

### 图标旁已有可见文字

文字已经为控件命名，因此应对辅助技术隐藏图标：

```html
<button class="button">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 3v12M7 10l5 5 5-5M5 20h14" />
  </svg>
  <span>Download report</span>
</button>
```

### 纯图标按钮

为按钮命名，并让图形保持装饰性：

```html
<button class="icon-button" type="button" aria-label="Close dialog">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
</button>
```

名称应描述操作，例如“关闭对话框”，而不是描述形状，例如“X”。工具提示可以帮助指针用户，但不能代替无障碍名称。

### 独立的信息图形

```html
<svg
  viewBox="0 0 24 24"
  role="img"
  aria-labelledby="status-title status-description"
>
  <title id="status-title">Deployment succeeded</title>
  <desc id="status-description">
    A check mark indicates that the production release completed.
  </desc>
  <path d="M4 12l5 5L20 6" />
</svg>
```

重复图形时，ID 必须唯一。复杂图表还需要在相邻 HTML 中提供等价说明；仅靠很长的 SVG 描述很难导航。

控件命名原则记录在 [WAI 的无障碍名称指南](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/) 中。

## 尺寸与间距

SVG 默认是行内元素，所以会像字母一样留下基线空隙。组件图标应获得明确几何尺寸：

```css
.icon {
  display: block;
  inline-size: 1em;
  block-size: 1em;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.button {
  display: inline-flex;
  min-block-size: 2.75rem;
  align-items: center;
  gap: 0.5rem;
}
```

图标需要跟随相邻文字缩放时，应使用 `em`。间距应由布局的 `gap` 控制，不要把外边距写进可复用图标组件。

描边图标在很小尺寸下可能显得太细。应使用针对该光学尺寸设计的图标，而不是用随意的 CSS 变换补偿。

## 可复用 React 组件

```jsx
function ArrowRightIcon({ size = "1em", title }) {
  const labelled = Boolean(title);

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {labelled ? <title>{title}</title> : null}
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
```

如果周围控件已经有文字或 `aria-label`，就不要传入 `title`，让组件保持装饰性。不要给图标与控件设置同一个名称，否则部分屏幕阅读器可能重复朗读。

## 练习：图标操作栏

```html
<nav class="actions" aria-label="Document actions">
  <button type="button">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12M7 10l5 5 5-5M5 20h14" />
    </svg>
    <span>Download</span>
  </button>

  <button class="icon-button" type="button" aria-label="More document actions">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </svg>
  </button>
</nav>
```

```css
.actions,
.actions button {
  display: inline-flex;
  align-items: center;
}

.actions {
  gap: 0.75rem;
}

.actions button {
  min-block-size: 2.75rem;
  gap: 0.5rem;
  padding-inline: 0.9rem;
  color: hsl(220deg 70% 35%);
}

.actions .icon-button {
  inline-size: 2.75rem;
  justify-content: center;
  padding: 0;
}
```
