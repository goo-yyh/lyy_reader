# 背景滤镜

`filter` 会改变元素自身渲染后的像素，`backdrop-filter` 则处理元素**背后可见**的像素，再把元素合成到结果之上。

半透明的粘性页眉是常见用法：

```html
<header class="site-header">
  <a href="/">Reader</a>
  <nav aria-label="Primary">…</nav>
</header>

<main>…</main>
```

```css
.site-header {
  position: sticky;
  inset-block-start: 0;
  z-index: 10;

  color: hsl(220deg 30% 12%);
  background: hsl(0deg 0% 100% / 0.78);
  border-block-end: 1px solid hsl(220deg 20% 20% / 0.12);
  backdrop-filter: blur(12px) saturate(120%);
}
```

背景必须允许一部分背后内容透出；不透明填充会完全遮住已过滤像素。半透明填充同时也是重要的回退方案，可以让文字在不同内容上保持可读。

## 渐进增强

先让组件在没有滤镜时正常工作，再进行增强：

```css
.glass-panel {
  background: hsl(0deg 0% 100% / 0.92);
}

@supports (backdrop-filter: blur(1px)) {
  .glass-panel {
    background: hsl(0deg 0% 100% / 0.68);
    backdrop-filter: blur(16px);
  }
}
```

不要让对比度只依赖模糊效果。应在允许出现的最亮、最暗和最复杂背景上测试面板，也要根据产品支持范围测试增强对比度、强制颜色和透明度相关的无障碍设置。

## 多个滤镜与视觉边界

与 `filter` 一样，该属性接受一个从左到右应用的列表：

```css
.glass-panel {
  backdrop-filter:
    blur(14px)
    saturate(125%)
    brightness(105%);
}
```

轻微组合通常比大幅色相旋转或对比度变化更好，因为后者会扭曲底层内容。边框、阴影或有色填充能帮助用户辨认面板边界，即使背后画面非常平静。

当 `backdrop-filter` 的值不是 `none` 时，它会参与合成并创建层叠上下文，这可能影响后代的 `z-index` 关系。覆盖层应使用有规划的层级系统，不要不断提高任意 `z-index` 数值。

## 性能

背景滤镜可能很昂贵，因为背后的像素需要在内容变化时重新采样和合成。过滤面积、模糊半径、动画和重叠层数越大，成本通常越高。

- 只过滤实际需要的最小区域。
- 页面滚动时避免为大面积模糊半径制作动画。
- 减少互相重叠的半透明层。
- 在有代表性的低功耗和移动设备上测试滚动。
- 性能不足时提供不透明或轻微半透明的回退。

目标是可读性与层次感，而不是最大程度的模糊。稳定、高对比度的面板，比让滚动或阅读变得困难的复杂玻璃效果更有价值。
