# 动画性能

流畅度是整个页面共同作用的结果，不是某一条 CSS 声明的固有属性。同一段动画作用在小型独立元素上可能成本很低，作用在包含滤镜、阴影、文字和大量后代的大面积表面上则可能很昂贵。

## 渲染流水线

一帧画面大体可能包含四类工作：

1. **样式**：解析选择器、继承、自定义属性和计算值。
2. **布局**：计算几何尺寸与位置。
3. **绘制**：记录并光栅化文字、边框、背景和阴影等像素。
4. **合成**：定位已经绘制的图层，并把它们混合成最终图像。

改变宽度、网格轨道、字体度量或文档位置可能要求布局；改变背景、边框或复杂阴影可能要求绘制。`transform` 和 `opacity` 经常可以参与合成，因此是动效属性的优秀默认选择，但任何属性都不能保证独占图层或具有固定成本。

## Transform 与 opacity 为什么有帮助

合成器可以移动或混合已经存在的表面，而不必重新绘制其内容：

```css
.drawer {
  opacity: 0;
  transform: translateX(1rem);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out;
}

.drawer[data-open='true'] {
  opacity: 1;
  transform: translateX(0);
}
```

这不表示“交给 GPU 就没有成本”。大图层会消耗内存，而且仍需上传、光栅化和混合。滤镜、遮罩、裁剪、不断变化的后代，或尺寸过大的屏幕外表面，都可能抵消预期收益。

## 图层提升与 `will-change`

`will-change` 用来提示某个元素很可能发生变化：

```css
.drawer[data-preparing='true'] {
  will-change: transform, opacity;
}
```

不要全局使用，也不要让每个动画元素一直保留它。提升过多表面会增加内存压力和合成工作。只有测量表明确有作用时，才在动画前不久添加，并在交互稳定后移除。

历史上常用 `translateZ(0)` 提示图层提升，但它会改变 transform 和 3D 渲染行为。应优先使用明确、临时的 `will-change`，并验证浏览器实际做出的图层决策。

## 主线程工作仍然重要

即使一个效果适合合成，当 JavaScript 阻塞输入和渲染，或每一帧都在页面其他位置触发布局时，它仍可能卡顿。直接操作期间应避免长时间同步任务。先批量完成 DOM 读取，再执行写入；必须由 JavaScript 驱动的视觉更新应使用 `requestAnimationFrame`。

除非运行时控制确有需要，否则不要用逐帧定时器替换声明式动画。定时器不与渲染同步，而 CSS 动画、transition 和 Web Animations API 都使用浏览器的动画时间线。

## 测量真实交互

用浏览器性能工具回答具体问题：

- 是否有长任务阻塞主线程？
- 每一帧是否都执行布局或绘制？
- 哪些区域被重新绘制？
- 浏览器是否创建了大量图层？
- 动画是否只在图像、字体或数据加载时变慢？

同时记录第一次运行和重复运行。测试有代表性的内容规模、缩放级别、设备像素比和低性能设备。不同浏览器引擎会选择不同的图层与光栅化策略，因此不能用一台桌面设备推断生产环境表现。

性能和无障碍存在交集。减弱动态效果分支会删除非必要运动，因此也减少工作量，但它存在的原因是用户舒适度，不能替代默认体验的性能优化。

## 练习

一条通知从右侧进入。初稿在每一帧动画化 `right` 和大范围 `box-shadow`。请改写它，让布局位置和阴影保持稳定，只使用 transform 与 opacity 完成移动。

## 解答

```css
.notification-slot {
  position: fixed;
  inset: 1rem 1rem auto auto;
  border-radius: 0.75rem;
  box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 0.18);
}

.notification {
  max-width: 24rem;
  padding: 1rem;
  border-radius: 0.75rem;
  background: white;
  opacity: 0;
  transform: translateX(1rem);
  transition:
    opacity 180ms ease-out,
    transform 220ms ease-out;
}

.notification[data-state='open'] {
  opacity: 1;
  transform: translateX(0);
}

@media (prefers-reduced-motion: reduce) {
  .notification {
    transition-duration: 0.01ms;
    transform: none;
  }
}
```

静止包装层负责定位和阴影，子元素只动画化 transform 与 opacity。这是一个合理假设，而不是性能证明；仍需使用真实内容分析实际通知。
