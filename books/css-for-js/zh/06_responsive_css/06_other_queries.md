# 宽度之外的媒体查询

媒体查询描述的是用户当前的输出环境和偏好，而不是设备品牌。宽度只是众多信号之一。

## 悬停与指针能力

`hover` 和 `pointer` 描述用户代理选定的**主要指针设备**：

| 特性 | 取值 | 含义 |
| --- | --- | --- |
| `hover` | `hover`、`none` | 主要指针能否方便地悬停 |
| `pointer` | `fine`、`coarse`、`none` | 主要指针的定位精度 |
| `any-hover` | `hover`、`none` | 任一可用指针能否方便地悬停 |
| `any-pointer` | `fine`、`coarse`、`none` | 任一可用指针提供的精度 |

混合形态笔记本可能同时拥有触摸屏和触控板，因此多个 `any-pointer` 值可以同时匹配。这些特性不会告诉你用户是否还在使用键盘或语音输入。

应把悬停当作增强效果：

```css
.button {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

@media (hover: hover) and (pointer: fine) {
  .button {
    text-decoration: none;
  }

  .button:hover {
    text-decoration: underline;
  }
}

.button:focus-visible {
  outline: 0.2rem solid currentColor;
  outline-offset: 0.2rem;
}
```

不要把必要内容或唯一交互路径藏在 `:hover` 后面。焦点样式要独立保留，所有输入方式都应获得足够大的目标。粗指针查询可以增加间距，但不能用它为默认状态中过小的点击目标开脱：

```css
.control {
  min-block-size: 2.75rem;
  min-inline-size: 2.75rem;
}

@media (pointer: coarse) {
  .control {
    min-block-size: 3rem;
    min-inline-size: 3rem;
  }
}
```

精确定义见 [Media Queries Level 4](https://www.w3.org/TR/mediaqueries-4/#mf-interaction)。

## 用户偏好

偏好媒体特性可以让页面配合浏览器和操作系统设置：

```css
:root {
  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface: #171717;
    --text: #f5f5f5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .decorative-animation {
    animation: none;
  }
}

@media (prefers-contrast: more) {
  .muted {
    color: CanvasText;
  }
}

@media (forced-colors: active) {
  .icon-button {
    border: 1px solid ButtonText;
  }
}
```

减少动态效果通常意味着移除或替换非必要运动，尤其是大幅缩放、平移和视差。若轻微的状态过渡有助于理解发生了什么，也不必不加区分地关闭所有 transition。

强制颜色模式可能覆盖作者颜色，并移除阴影等效果。优先使用语义化 HTML 和系统颜色；只有当内容含义会因此丢失时，才使用 `forced-color-adjust: none`。

## 其他环境

打印规则适合移除操作控件、显示链接地址并避免难看的分页：

```css
@media print {
  nav,
  .toolbar {
    display: none;
  }

  article {
    max-width: none;
  }
}
```

`orientation`、`aspect-ratio`、`resolution`、`color-gamut` 和 `display-mode` 可以解决更具体的问题。应查询真正约束设计的属性。例如，横屏手机和高度很小的桌面窗口虽然方向相同，所需布局却可能完全不同。
