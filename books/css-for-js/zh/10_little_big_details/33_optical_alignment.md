# 光学对齐

数学居中对齐的是盒子，光学对齐则调整盒子内部的可见形状，让结果在视觉上**显得**平衡。

标题四周的 padding 完全相等，文字仍可能看起来偏低：

![标题四周相等的 CSS 测量值在视觉上并不相等](../../images/10_little_big_details_33_01_the_results_above_showing_the_measurements.png)

文本布局依据字体度量和行盒，而不是当前这些字母实际绘制出的轮廓：

![行盒在可见字形上下方都包含额外空间](../../images/10_little_big_details_33_02_the_results_above_showing_the_measurements.png)

行盒需要为上伸部、下伸部、重音符号和当前字符串中未必出现的其他字形留出空间，`line-height` 还可能增加额外行距。因此，可见“墨迹”很少正好位于 CSS 盒的几何中心。

## 先匹配真实排版

进行光学修正前，先排除意外差异：

- 加载设计中使用的同一字体文件和字重。
- 匹配字号、行高、字距和可变字体轴。
- 确认 Web 字体已经加载，而不是正在测量后备字体。
- 在目标缩放比例和设备像素比下比较。
- 检查 SVG `viewBox` 空白和图标字形的左右边距。

设计软件与浏览器可能使用不同文本盒和光栅化方式，因此相同的数字 padding 并不保证相同的可见间距。应把设计测量值当作初始约束，再评估实际渲染结果。

## 保留间距系统

设计 token 仍应定义主要节奏：

```css
:root {
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
}

.badge {
  padding-block: var(--space-2);
  padding-inline: var(--space-3);
}
```

如果某个重复组件需要小幅修正，应把修正编码在组件中，并记录其目的：

```css
.badge__label {
  position: relative;
  inset-block-start: -0.04em;
}
```

这样既保留共享间距尺度，也承认可见字形并不对称。不要在单个实例中散落没有解释的 `1px` 调整。

## 有意识地选择布局移动或视觉移动

Margin 会改变布局并影响相邻元素，transform 或 `translate` 长属性只会移动绘制结果：

```css
.optical-shift {
  translate:
    var(--optical-x, 0)
    var(--optical-y, 0);
}

.notification-count {
  --optical-y: -0.04em;
}
```

周围空间确实错误时，应调整布局。布局盒应保持不变、只需微调字形墨迹时，使用视觉偏移。两种技术都不会改变阅读顺序或语义。

图标与文字并排时，应先对齐稳定的包装器，再修正内部图形：

```css
.label-with-icon {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.label-with-icon svg {
  inline-size: 1em;
  block-size: 1em;
  translate: 0 -0.04em;
}
```

应先修正错误的 SVG `viewBox`，不要在每次使用时都靠位移补偿本可避免的空白。

## 裁剪文本盒

CSS 已包含一组仍在逐步普及的属性，可按选定字体度量裁剪行盒空间：

```css
@supports (text-box-trim: trim-both) {
  .display-heading {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }
}
```

`cap` 在起始边采用字体的大写字母高度，`alphabetic` 在结束边采用字母基线边缘。字体数据和书写系统仍会影响结果，也必须针对产品目标浏览器测试支持情况。未裁剪布局应保持为可用回退。

## 评审清单

光学对齐要用真实内容测试，而不只是“Hello”：

- 大写、小写、数字、标点和下伸字形。
- 本地化字符串和不同文字系统。
- 支持范围内最小与最大的字号。
- 单行和换行标签。
- 轮廓不同的图标。
- 视觉位移后的焦点轮廓与点击区域。

光学对齐不是追逐截图级像素一致，而是在字体或图形几何让可复用组件持续显得失衡时，采用的一种受控例外。
