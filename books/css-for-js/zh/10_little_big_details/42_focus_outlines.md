# 设计焦点轮廓

Outline 会绘制在元素周围，但不占据布局空间。与边框不同，添加轮廓不会改变盒子尺寸，也不会移动相邻内容。

```css
.example {
  outline: 3px solid rebeccapurple;
  outline-offset: 3px;
}
```

`outline-offset` 会让轮廓远离边框边缘。负值会把它移到内部，在祖先会裁掉外部绘制内容时很有用。

## 可靠的焦点指示器

通过 `:focus-visible` 应用自定义焦点样式：

```css
:where(a, button, input, select, textarea):focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

焦点环必须在每一种相邻颜色上保持可见。双色指示器可以在复杂表面上维持对比：

```css
.control:focus-visible {
  outline: 3px solid Canvas;
  outline-offset: 2px;
  box-shadow: 0 0 0 5px var(--focus-ring);
}
```

内部轮廓把控件与外部焦点环分开。`Canvas` 是会跟随用户环境的系统颜色。

仅使用 box shadow 并不能可靠替代 outline。阴影可能被裁剪、在强制颜色模式中被抑制，也可能与表达高度的阴影混淆。应保留轮廓作为语义视觉基础。

## 强制颜色

系统颜色会适配高对比度和强制颜色主题：

```css
@media (forced-colors: active) {
  .control:focus-visible {
    outline: 3px solid Highlight;
    outline-offset: 3px;
    box-shadow: none;
  }
}
```

不要在该模式中强制使用任意品牌色。系统调色板用于维持用户主动要求的视觉区分。

## 裁剪与圆角控件

带 `overflow: hidden` 或其他裁剪的祖先，可能截断控件外部的焦点环。可以按以下优先顺序修复：

1. 移除不必要的裁剪。
2. 把焦点指示器放到不受裁剪、并能代表同一控件的包装器上。
3. 使用负 `outline-offset` 把轮廓移入内部。
4. 增加足够内部空间，避免内置焦点环覆盖内容。

不要因为裁剪使实现不方便，就删除焦点指示器。

浏览器通常会沿圆角几何绘制轮廓，但复杂形状和跨行内联链接的结果可能不同。应测试真实控件，不能假定它一定与矩形设计稿相同。

## 评审标准

焦点指示器应当：

- 在每种主题和状态中都清楚可见。
- 包围或明确指出获得焦点的控件。
- 在高倍缩放下仍保持可见。
- 不会被滚动、粘性页眉、覆盖层或裁剪隐藏。
- 不只依赖轻微颜色变化。
- 能与选中、错误和悬停状态区分。

一致性很有帮助，但清晰度更重要。与其使用在某个表面上消失的精致自定义焦点环，不如保留原生指示器。
