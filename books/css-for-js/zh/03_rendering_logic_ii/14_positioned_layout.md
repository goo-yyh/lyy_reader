# 定位盒子与溢出

定位与溢出是彼此独立的系统：

- **包含块**提供坐标与尺寸参照；
- **overflow 值**提供裁剪，有时也提供滚动；
- **层叠上下文**提供绘制顺序。

一个元素可以同时参与三个系统，但这些术语不能互相替代。

## 绝对定位子元素可以扩大滚动区域

当滚动容器同时也是绝对定位子元素的包含块时，放在其 padding box 之外的子元素可以参与可滚动溢出区域计算：

```html
<style>
  .scroller {
    position: relative;
    width: 180px;
    height: 140px;
    overflow: auto;
    border: 3px solid;
  }

  .box {
    position: absolute;
    top: 180px;
    left: 24px;
    width: 120px;
    height: 80px;
    background: deeppink;
  }
</style>

<div class="scroller">
  <div class="box"></div>
</div>
```

绝对定位让 `.box` 不参与常规流尺寸计算，但不会让它从溢出计算中消失。滚动器可以通过改变滚动位置把它显示出来。

这并不意味着每种视觉效果都会在所有方向扩大可滚动区域。滚动原点、transform、不可达溢出、书写模式和引擎细节都会产生影响。如果组件依赖精确滚动范围，应实际测量 `scrollWidth` 与 `scrollHeight`。

## 祖先裁剪中的包含块例外

CSS 对绝对定位后代有一条长期规则：位于盒子与其包含块**之间**的 overflow 裁剪祖先，不一定会裁剪这个盒子。来看下面的结构：

```html
<style>
  .page {
    position: relative;
    padding: 32px;
  }

  .clipper {
    width: 160px;
    height: 120px;
    overflow: hidden;
    border: 3px solid;
  }

  .box {
    position: absolute;
    top: 24px;
    left: 140px;
    width: 100px;
    height: 80px;
    background: deeppink;
  }
</style>

<main class="page">
  <div class="clipper">
    <div class="box"></div>
  </div>
</main>
```

绝对定位包含块是 `.page`，而不是 `.clipper`。按照 CSS overflow 规则，`.clipper` 位于盒子和包含块之间，因此它的 overflow 并不能可靠地形成作者通常预期的裁剪边界。

如果 `.clipper` 同时也应该拥有裁剪，就让它成为包含块：

```css
.clipper {
  position: relative;
  overflow: hidden;
}
```

这样坐标系与裁剪所有者就对齐了。

理解这条例外有助于排查旧布局问题，但不应把它当作“弹出 tooltip”的技巧。transform、containment、嵌套滚动器、浏览器演进和碰撞处理都会让方案变得脆弱。应选择明确的 DOM 架构。

## 固定定位后代

如果固定定位包含块位于普通裁剪祖先之外，那么固定在 viewport 上的盒子同样不受该祖先局部 overflow 控制：

```html
<style>
  .panel {
    width: 180px;
    height: 120px;
    overflow: hidden;
    border: 3px solid;
  }

  .fixed-note {
    position: fixed;
    top: 16px;
    right: 16px;
  }
</style>

<div class="panel">
  <button class="fixed-note" type="button">Viewport note</button>
</div>
```

但是，给 `.panel` 添加 transform 或布局/绘制包含后，它可能成为固定定位包含块：

```css
.panel {
  transform: translateX(0);
  overflow: hidden;
}
```

此时 fixed 子元素被捕获到面板的坐标与裁剪环境中。因此，“fixed 总能逃出 overflow”是错误结论。

## Portal 改变祖先关系，不改变 CSS 规则

React Portal 只有把最终 DOM 节点放到裁剪祖先之外的目标中，才可能有帮助：

```text
body
├── .panel (overflow: hidden)
│   └── React owner of tooltip
└── #overlay-root
    └── portaled tooltip
```

tooltip 不再是 `.panel` 的 CSS 后代。如果 `#overlay-root` 位于 `.panel` 内，或位于另一个被裁剪、低层级的祖先内，Portal 就无法解决问题。

在另一个 DOM 子树中相对锚点定位覆盖层，还需要进行几何计算。实现必须考虑：

- `getBoundingClientRect()` 坐标；
- viewport 和嵌套滚动产生的移动；
- 缩放与尺寸变化；
- 与 viewport 边缘的碰撞；
- 书写方向；
- 焦点与关闭行为。

与其假设固定的 `top` 和 `left`，不如使用经过测试的定位库，或在支持并适用时使用 CSS 锚点定位。

## 顶层元素采用不同的裁剪行为

打开的 popover 或模态对话框会被提升到浏览器顶层。普通祖先 `overflow` 和层叠上下文无法困住这个顶层条目：

```html
<div class="panel" style="overflow: hidden">
  <button popovertarget="details-popover">Details</button>
  <aside id="details-popover" popover>
    This content is in the top layer while open.
  </aside>
</div>
```

元素在 DOM 中仍位于作者编写的位置，但浏览器会把它绘制到顶层。这与 Portal 有本质区别。

## 排障矩阵

当定位盒子消失或产生异常滚动条时，应分别回答每个问题：

| 问题 | 检查项 |
| --- | --- |
| inset 根据哪里测量？ | 绝对/固定定位包含块 |
| 哪个祖先裁剪了它？ | 计算后的 `overflow`、containment、clip path |
| 被裁剪内容能否滚动显示？ | 滚动容器与滚动口 |
| 为什么它位于另一个盒子后面？ | 层叠上下文树 |
| 框架是否移动了它的 DOM 节点？ | 最终渲染 DOM 与 Portal 目标 |
| 它是否位于浏览器顶层？ | dialog/popover 打开状态与 DevTools |

不要用 `z-index` 修复裁剪，也不要用 Portal 掩盖包含块错误。应针对真正出错的系统选择工具。

旧的裁剪例外见 [CSS 2 overflow](https://www.w3.org/TR/CSS2/visufx.html#overflow-clipping)，当前滚动与裁剪概念见 [CSS Overflow](https://www.w3.org/TR/css-overflow-3/)。
