# 单位

CSS 像素（`px`）是一种固定参考单位，常用于边框、图标和需要精确控制的布局值：

```css
.box {
  width: 1000px;
  margin-top: 32px;
  padding: 8px;
}
```

一个 CSS 像素不一定等于一个物理设备像素。浏览器会根据缩放级别和设备像素密度把它映射到显示器，从而让 CSS 在不同屏幕上使用稳定的坐标系统。

## Ems

`em` 是一个 *相对* 单位。在大多数属性中，它以当前元素的计算字体大小为基准；当 `em` 本身用于 `font-size` 时，则以从父元素继承的字体大小为基准。

如果某个标题的 `font-size` 是 24px，而我们给它设置 `2em` 的底部内边距，那么可以预期这个元素底部会有 48px 的缓冲空间（2 × 24px）。

复现下面的简短示例，并**调整字体大小**，观察这些单位如何工作：

```html
<style>
  p {
    /* Change me! */
    font-size: 24px;
    
    padding-bottom: 2em;
    border: 1px solid;
  }
</style>

<p>
  This paragraph has a relative amount of bottom padding!
</p>
```

再看另一个例子：试着修改字体大小，观察它如何影响子级 span：

```html
<style>
  p {
    /* Change me! */
    font-size: 18px;
  }
</style>

<p>
  <span style="font-size: 1em">
    This
  </span>
  <span style="font-size: 0.8em">
    sentence
  </span>
  <span style="font-size: 0.64em">
    gets
  </span>
  <span style="font-size: 0.5em">
    quieter
  </span>
  <span style="font-size: 0.4em">
    and
  </span>
  <span style="font-size: 0.32em">
    quieter
  </span>
</p>
```

当组件比例应该随周围文字缩放时，可以使用 `em`，例如需要跟随标签一起放大的图标、徽章和控件。如果嵌套的 `em` 字号会不断复合、难以预测，则应避免这种写法。

## Rems

`rem` 单位和 `em` 很像，但有一个关键区别：**它始终相对于根元素，也就是 `<html>` 标签。**

所有 `rem` 长度都以根元素的计算字体大小为基准。在常见浏览器默认设置中它是 `16px`，但用户和用户代理都可以选择其他值。

在下面的示例中，**修改 `html` 元素的字体大小：**

```html
<style>
  html {
    font-size: 16px;
  }
</style>

<h1>Relative units scale together</h1>
<h2>A short demonstration</h2>
<p>Change the root font size and observe how every rem-based size responds.</p>
```

注意，当你改变根元素字体大小时，*所有* 文本都会随之缩放。这就是大家喜欢 `rem` 的原因。不管元素位于 DOM 树的哪个位置，`rem` 都是一致的。

它像像素一样稳定、可预测，但在用户增大或减小默认字体大小时，又能尊重用户偏好。

上面的固定根字号只用于演示。在生产环境中，把根字号保留为 `100%` 可以尊重用户偏好的默认字体大小。页面缩放仍会缩放像素值，但固定根字号可能会覆盖用户单独设置的字号偏好。

如果你确实想改变 `rem` 单位的基准字体大小，可以使用百分比：

```css
html {
  /* 20% bigger `rem` values, app-wide! */
  font-size: 120%;
}
```

## 百分比

百分比单位经常和宽度/高度一起使用，用来占据可用空间的一部分。

```html
<style>
  .box {
    width: 250px;
    height: 250px;
    background-color: pink;
  }

  .child {
    width: 50%;
    height: 75%;
    background-color: black;
  }
</style>

<div class="box">
  <div class="child"></div>
</div>
```

在这个例子中，我们创建了一个固定尺寸的盒子（250px × 250px），然后添加了一个相对尺寸的子元素。当 `.box` 元素尺寸变化时，子元素也会相应缩放。

百分比的参考值取决于具体属性。百分比宽度通常以包含块宽度为基准；百分比高度需要包含块具有确定高度才能解析，否则往往表现得像 `auto`。百分比内边距和外边距则以包含块的行内尺寸为基准，即使设置的是上下两侧。

## 如何选择单位

没有一种单位适用于所有场景，应根据设计关系选择参考基准：

- 文字和间距需要响应用户的根字号偏好时，使用 `rem`。
- 数值需要随组件自身文字缩放时，使用 `em`。
- 数值需要占据属性所定义参考范围的一部分时，使用 `%`。
- 数值需要响应视口或组件边界时，使用视口单位或容器单位。
- 细小固定细节不需要随字体缩放时，可以使用 `px`。

可访问性取决于整个界面在文字放大、页面缩放、窄视口和用户覆盖样式下的表现，而不是简单禁用某一种单位。应测试这些条件，而不是机械地转换数值。
