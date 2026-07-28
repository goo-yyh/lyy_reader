# 3D 渲染上下文

堆叠上下文和 3D 渲染上下文回答的是不同问题。堆叠上下文负责分组普通绘制顺序；3D 渲染上下文让变换后的平面共享坐标空间，使深度影响它们的交叉和排序。

## 建立共享 3D 空间

`transform-style: preserve-3d` 允许变换后的后代参与共享深度：

```css
.scene {
  perspective: 900px;
}

.object {
  transform-style: preserve-3d;
}

.object__front {
  transform: translateZ(30px);
}

.object__back {
  transform: translateZ(-30px);
}
```

Perspective 应放在观察场景的祖先上。Preserve-3d 应放在对应的可变换元素上，它的后代需要共享深度。

`transform-style` 不会继承。需要扩展同一 3D 上下文的每个中间可变换祖先，都要设置 `preserve-3d`。

## 扁平化

初始值是 `flat`。扁平元素会先把后代渲染成一组，再让整组参与父级 3D 场景。组内 Z 轴差异不再和扁平组外部内容进行深度排序。

```css
.scene {
  perspective: 900px;
}

.group {
  transform-style: flat;
}
```

当组件需要作为一张整体卡片时，扁平化很有用。如果某个子元素原本应当穿到场景中其他兄弟元素之前或之后，扁平化就是错误。

## 强制扁平化的分组属性

有些效果要求先把后代渲染成一张中间图像。如果设置 `preserve-3d` 的元素同时使用这些值，它实际使用的 transform style 会被强制改为 `flat`。重要示例包括：

- 小于 `1` 的 `opacity`；
- 非 `none` 的 `filter`；
- 通过 `clip-path`、遮罩或旧式 `clip` 进行裁剪；
- `isolation: isolate` 或非 normal 的 `mix-blend-mode`；
- paint containment；
- 除 `visible` 和 `clip` 之外的 `overflow` 值。

精确分组列表由 transform 及相关规范定义，也可能继续演进。当深度意外消失时，应检查平面和场景之间的每一个祖先。

## 使用包装层分离职责

不要让同一个元素既保留深度，又裁剪内容、整体淡化并应用滤镜。应拆分这些职责：

```html
<div class="scene-clip">
  <div class="scene">
    <div class="object">
      <div class="object__layer object__layer--near"></div>
      <div class="object__layer object__layer--far"></div>
    </div>
  </div>
</div>
```

```css
.scene-clip {
  overflow: hidden;
  border-radius: 1rem;
}

.scene {
  perspective: 900px;
}

.object {
  position: relative;
  min-height: 12rem;
  transform-style: preserve-3d;
}

.object__layer {
  position: absolute;
  inset: 2rem;
}

.object__layer--near {
  background: rgb(255 175 75 / 0.8);
  transform: translateZ(50px);
}

.object__layer--far {
  background: rgb(55 120 210 / 0.8);
  transform: translateZ(-30px);
}
```

裁剪发生在保留深度的元素之外。场景负责投影，对象负责共享 3D 上下文。

## 深度顺序不等于普通 `z-index`

在同一个 3D 渲染上下文中，累积 Z 位置和平面交叉会影响渲染。`z-index` 仍然参与堆叠规则，但它不是覆盖 3D 深度的通用手段。

到了扁平组或其他堆叠上下文的边界，整组会和外部内容进行比较。如果一个平面必须穿过这条边界，应重构场景，而不是不断提高任意 `z-index`。

## 浏览器差异与测试

复杂的相交平面、裁剪、滤镜、文字光栅化和背面边缘，在历史上都容易暴露渲染差异。能够解析语法，并不代表输出完全相同。

需要测试：

- 每个目标引擎和多个设备像素比；
- 动画中间状态，而不只是端点；
- 页面缩放和文字缩放；
- 焦点轮廓和命中测试；
- 减弱动态效果状态；
- 关键视觉几何的截图。

如果 3D 效果只是装饰，应保留平面后备方案。

## 练习

下面的对象失去了深度。请找出原因并重构：

```css
.scene {
  perspective: 800px;
}

.stack {
  overflow: hidden;
  transform-style: preserve-3d;
}
```

## 解答

`overflow: hidden` 是分组值，因此会强制 `.stack` 扁平化。把裁剪移动到外层包装：

```css
.clipper {
  overflow: hidden;
}

.scene {
  perspective: 800px;
}

.stack {
  transform-style: preserve-3d;
}
```

对应层级是 `.clipper > .scene > .stack`。现在每个元素只负责一种渲染职责。
