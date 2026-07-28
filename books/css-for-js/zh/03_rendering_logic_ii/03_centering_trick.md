# 定位盒子的居中

定位提供了多种让盒子居中的方法。具体选择取决于盒子尺寸是否已知、它是否应留在常规流中，以及应以哪个矩形为参照。

## 对向 inset 与自动 margin

对于尺寸确定的绝对定位或固定定位盒子，可以在每条轴两端设置相等的 inset，并使用自动 margin：

```html
<style>
  .stage {
    position: relative;
    min-height: 280px;
    border: 2px solid;
  }

  .dialog {
    position: absolute;
    inset: 0;
    width: min(24rem, calc(100% - 32px));
    height: 10rem;
    margin: auto;
    padding: 16px;
    border-radius: 12px;
    background: white;
    box-shadow: 0 12px 40px rgb(0 0 0 / 0.2);
  }
</style>

<div class="stage">
  <section class="dialog" aria-labelledby="dialog-title">
    <h2 id="dialog-title">Centered panel</h2>
    <p>The stage is this box's containing block.</p>
  </section>
</div>
```

`inset: 0` 是下面四条声明的简写：

```css
.dialog {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
```

对向 inset 会在固定尺寸的 margin box 周围形成剩余空间。自动 margin 平分这部分空间，从而让盒子沿两条轴居中。

需要满足以下条件：

- `position` 是 `absolute` 或 `fixed`；
- 居中轴两端的 inset 都不是 `auto`，并且相等；
- 盒子没有在该轴上占满全部可用空间；
- 该轴两端的 margin 都是 `auto`。

只设置对应的一对属性，就能仅沿一条轴居中：

```css
.toast {
  position: fixed;
  right: 0;
  bottom: 24px;
  left: 0;
  width: fit-content;
  max-width: calc(100% - 32px);
  margin-inline: auto;
}
```

## 未知尺寸或内容决定的尺寸

另一种常见方法是先把盒子的左上角放到中心，再按盒子**自身**尺寸的一半反向平移：

```css
.popover {
  position: absolute;
  top: 50%;
  left: 50%;
  max-width: calc(100% - 32px);
  transform: translate(-50%, -50%);
}
```

这里两类百分比的参照物不同：

- `top: 50%` 和 `left: 50%` 根据包含块解析；
- `translate(-50%, -50%)` 根据被变换盒子自身解析。

这种方法适用于内容决定的尺寸，但 `transform` 会建立层叠上下文，并可能为定位后代建立包含块；它还可能产生亚像素文本渲染。在复杂组件中，这些副作用需要纳入考虑。

## 不需要定位时

如果居中元素应参与布局，应使用父元素的布局系统：

```css
.stage {
  display: grid;
  place-items: center;
  min-height: 280px;
}
```

对于普通卡片或空状态，这通常是最简单的选择。只有当元素应覆盖其他内容，或包含块尺寸必须独立于居中盒子时，绝对居中才更合适。

对于真正的模态对话框，居中只是视觉层面。应优先使用原生模态 `<dialog>` 或可靠的无障碍对话框实现，明确处理焦点、关闭方式、背景 inert 状态和顶层行为。

## 拉伸而不是居中

如果 width 和 height 保持 `auto`，`inset: 0` 会把绝对定位盒子拉伸到包含块大小，而不是让一个小盒子居中：

```css
.scrim {
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / 0.45);
}
```

这很适合作为遮罩层。如果需要较小的居中盒子，应再提供确定尺寸或内容尺寸，并配合自动 margin。

相关 inset 与绝对尺寸计算见 [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/)。
