# 相对定位

![渲染逻辑 II 封面](../../images/03_rendering_logic_ii_01_cover.png)

`position` 属性用来选择定位方案。它的初始值是 `static`；`relative`、`absolute`、`fixed` 和 `sticky` 会让盒子成为**定位盒子**，并允许 inset 属性对它生效。

| 值 | 是否留在常规流中 | inset 的参照物 |
| --- | --- | --- |
| `static` | 是 | inset 不生效 |
| `relative` | 是 | 盒子的原始位置 |
| `absolute` | 否 | 绝对定位包含块 |
| `fixed` | 否 | 固定定位包含块 |
| `sticky` | 是 | 最近滚动口，同时受包含块约束 |

本章先从变化最小的 `position: relative` 开始。

## 先参与布局，再产生视觉偏移

相对定位盒子的布局位置与静态盒子完全相同。随后，浏览器只移动它绘制出来的位置，不会挪动后面的兄弟元素，也不会回收它原本占据的空间。

```html
<style>
  .card {
    width: 180px;
    padding: 12px;
    border: 2px solid;
  }

  .shifted {
    position: relative;
    inset-block-start: 16px;
    inset-inline-start: 24px;
    background: mistyrose;
  }
</style>

<div class="card shifted">Shifted visually</div>
<div class="card">Still uses the original layout position</div>
```

第二张卡片不会向下或横向移动。第一张卡片原来的位置仍然保留，因此两个盒子可能重叠。

这与 margin 不同：

```css
.moves-layout {
  margin-block-start: 16px;
}

.moves-only-itself {
  position: relative;
  inset-block-start: 16px;
}
```

margin 会参与布局；相对定位的 inset 是布局完成后的偏移。不过，被移动的盒子仍可能扩大祖先的**可滚动溢出区域**。

## inset 与书写方向

物理方向属性是 `top`、`right`、`bottom` 和 `left`。`inset` 简写可以一次设置四个方向：

```css
.note {
  position: relative;
  top: -4px;
  left: 8px;
}

.overlay {
  position: absolute;
  inset: 0;
}
```

如果界面需要适配不同书写模式或文本方向，优先使用流相对属性：

```css
.badge {
  position: relative;
  inset-block-start: -0.25em;
  inset-inline-start: 0.5em;
}
```

`inset-block-start` 表示“块轴起始边”，`inset-inline-start` 会跟随书写方向。这样，当设计要求并不固定为“上方”和“左侧”时，就不必把方向写死。

如果同一轴两端的 inset 都不是 `auto`，其中一端会根据书写方向取得优先级。相对定位时通常每条轴只设置一个 inset，不要依赖这种冲突处理。

## 为后代建立包含块

`position: relative` 还有一个重要作用：它会为绝对定位后代建立包含块。

```html
<style>
  .avatar {
    position: relative;
    width: 80px;
    height: 80px;
  }

  .status {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: limegreen;
  }
</style>

<div class="avatar">
  <img src="/images/avatar.png" alt="Ada">
  <span class="status" aria-label="Online"></span>
</div>
```

头像自身没有移动，但它成为 `.status` 的坐标参照。这正是组件容器上经常出现一个看似没有效果的 `position: relative` 的原因。

## 层叠行为

`z-index: auto` 的相对定位盒子不会建立自己的层叠上下文；给它一个整数 `z-index` 才会建立：

```css
.toolbar {
  position: relative;
  z-index: 1;
}
```

当后代要与工具栏外部的内容竞争绘制顺序时，这一区别非常重要。后文会详细讲解层叠上下文。

## 选择合适的工具

以下情况适合使用相对定位：

- 元素应保留原空间，但需要视觉上的微调；
- 组件需要为绝对定位后代提供包含块；
- 定位盒子需要局部 `z-index`。

如果周围布局应当跟着变化，应使用 margin、padding、Flexbox 或 Grid。面向动画的移动可使用 `transform: translate(...)`；不过 transform 对包含块、层叠和命中测试的影响不同。

规范模型见 [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/)。
