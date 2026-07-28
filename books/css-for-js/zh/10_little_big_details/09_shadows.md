# CSS 阴影

阴影可以表达分隔、高度、焦点或假想光源的方向。它应服务于界面层级，而不是装饰每一个盒子。

CSS 提供三种相关工具：

- `box-shadow` 跟随元素盒子。
- `text-shadow` 跟随文字字形。
- `filter: drop-shadow()` 跟随元素及其后代渲染结果的 Alpha 轮廓。

## `box-shadow`

盒阴影可以包含水平偏移、垂直偏移、模糊半径、扩张半径、颜色，以及可选的 `inset` 关键字：

```css
.card {
  box-shadow:
    0 0.75rem 1.5rem -0.5rem hsl(220deg 40% 10% / 0.28);
}
```

按顺序理解这些值：

1. `0`：水平偏移。
2. `0.75rem`：垂直偏移。
3. `1.5rem`：模糊半径。
4. `-0.5rem`：扩张半径。
5. 最后一个值：阴影颜色。

正扩张值会扩大阴影的初始形状，负值会收缩它；模糊半径不能为负数。

多个阴影用逗号分隔，最先列出的绘制在最上层：

```css
.card {
  box-shadow:
    0 1px 2px hsl(220deg 40% 10% / 0.14),
    0 1rem 3rem hsl(220deg 40% 10% / 0.18),
    inset 0 0 0 1px hsl(0deg 0% 100% / 0.18);
}
```

把紧贴表面的接触阴影与更柔和的环境阴影叠加，通常比一层很深的模糊更自然。

## `drop-shadow()`

该滤镜使用两个偏移、模糊标准差和颜色：

```css
.sticker {
  filter: drop-shadow(
    0.25rem 0.5rem 0.7rem hsl(220deg 40% 10% / 0.35)
  );
}
```

第三个长度的定义与 `box-shadow` 模糊半径不同，因此相同数字不会产生完全相同的柔和度。`drop-shadow()` 没有扩张距离或内阴影模式；它的主要优势是[轮廓阴影](10_contoured_shadows.md)一章介绍的不规则轮廓。

## `text-shadow`

文字阴影接受水平偏移、垂直偏移、可选模糊半径和颜色：

```css
.hero-title {
  color: white;
  text-shadow:
    0 1px 2px hsl(220deg 40% 10% / 0.75),
    0 0.35rem 1rem hsl(220deg 40% 10% / 0.35);
}
```

轻微阴影可以帮助文字在内容变化的图片上保持可读，但它不能替代足够对比度。当底层媒体差异很大时，应优先使用稳定的遮罩或背景。

## 实用的阴影系统

定义少量语义层级，不要为每个组件临时发明数值：

```css
:root {
  --shadow-color: 220deg 40% 10%;
  --shadow-low:
    0 1px 2px hsl(var(--shadow-color) / 0.16);
  --shadow-medium:
    0 0.5rem 1rem -0.25rem hsl(var(--shadow-color) / 0.22);
  --shadow-high:
    0 1.5rem 3rem -0.75rem hsl(var(--shadow-color) / 0.3);
}
```

应在每种主题中测试阴影。为白色表面调整的阴影在深色表面上可能消失或显得污浊；深色主题可能需要更低透明度、不同色相或一条淡色边框。

大面积模糊阴影和滤镜会扩大绘制区域，并可能增加合成成本。滚动期间避免为大模糊半径制作动画，也要在有代表性的设备上测量复杂表面。
