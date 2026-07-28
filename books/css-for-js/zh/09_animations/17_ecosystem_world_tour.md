# 动画 API 与生态系统

应根据交互需要的控制能力选择动画工具。对于简单状态变化，更大的库不一定更强；对于可取消的运行时序列，纯 CSS 也不一定更简单。

## CSS Transition

以下情况适合 transition：

- CSS 属性跟随状态变化；
- 主要只有两个端点；
- 中断和反向应自然发生；
- JavaScript 不需要逐帧控制。

Transition 会把状态留在选择器中，而且通常需要最少的协调代码。

## CSS 关键帧动画

以下情况适合关键帧：

- 效果包含多个停靠点；
- 需要重复或交替；
- 动画名称生效时就应开始；
- 序列可以保持声明式。

关键帧不适合保存应用状态。底层类名或属性仍应定义持久结果。

## Web Animations API

WAAPI 会把浏览器动画模型暴露给 JavaScript。`Element.animate()` 接收关键帧和时间选项，并返回可以暂停、反向、取消或检查的 `Animation`：

```js
function animateSelection(indicator, fromX, toX) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion) {
    indicator.style.transform = `translateX(${toX}px)`;
    return Promise.resolve();
  }

  const animation = indicator.animate(
    [
      { transform: `translateX(${fromX}px)` },
      { transform: `translateX(${toX}px)` },
    ],
    {
      duration: 220,
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    }
  );

  indicator.style.transform = `translateX(${toX}px)`;

  return animation.finished.catch(() => {});
}
```

底层样式会立即更新，因此取消或完成临时效果都不会恢复过期状态。应把动画对象视为资源，并在清理阶段取消。

CSS transition 和动画也可以通过 `element.getAnimations()` 获取，从而共享暂停、检查和完成处理。

## View Transition

View Transitions API 可以捕获新旧渲染状态，并动画化生成的 transition 伪元素。当 DOM 结构或路由内容变化，但需要保留视觉连续性时，它很有用。

始终进行特性检测，并把无动画更新作为后备：

```js
function updateView(update) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion || !document.startViewTransition) {
    update();
    return;
  }

  document.startViewTransition(update);
}
```

同文档、跨文档能力、导航集成和高级命名在不同引擎中的到达时间不同。应测试实际流程，不能假定每种 view transition 都可用。

View transition 不会替代路由、焦点管理、滚动恢复或减弱动态效果设计。它只围绕状态更新动画化视觉快照。

## 滚动驱动动画

滚动时间线和视图时间线可以让 CSS 进度跟随滚动容器或元素可见程度，从而避免逐次滚动 JavaScript。但滚动关联位移可能引起不适，各项时间线特性的支持也存在差异。

使用 `@supports` 进行增强，并在减弱动态效果模式下删除非必要运动：

```css
@keyframes heading-reveal {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .chapter-heading {
      animation: heading-reveal linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 35%;
    }
  }
}
```

即使整条规则被忽略，内容也必须已经可读。

## 动效与时间线库

以下需求可能适合使用库：

- 手势跟踪与中断；
- 弹簧或衰减模型；
- 布局测量和共享元素协调；
- 复杂时间线；
- 框架生命周期集成；
- SVG 路径或 Canvas 专用工作。

应评估具体行为，而不是流行度：

- 每个效果能否取消和清理？
- 是否尊重减弱动态效果？
- 服务端渲染是否确定？
- 是否保留焦点和语义状态？
- 交互增加了多少代码与运行时成本？
- 是否存在静态后备？

库的变化速度通常快于 Web 平台原语。应让领域状态保持独立，使动画层可以被替换。

## 决策顺序

从能够满足需求的最小模型开始：

1. 静态 CSS 状态。
2. 两个状态之间的 CSS transition。
3. 声明式序列使用 CSS 关键帧。
4. 运行时时间控制和取消使用 WAAPI。
5. View 或滚动时间线处理对应的特定视觉关系。
6. 当手势、弹簧、布局协调或创作规模足以支撑成本时使用库。

这不是排名。只要所有权清晰，同一个界面可以使用多个层次。

## 练习

为以下情况选择工具并解释原因：

1. 按钮聚焦时改变颜色。
2. 等待指示器重复三个视觉停靠点。
3. 路由变化时，需要在两种布局之间保留一张产品图片。
4. 可拖动浮层需要速度和弹簧稳定效果。
5. 一个可取消序列需要协调运行时选择的十个元素。

## 解答

1. CSS transition：由两个选择器值驱动，并且可以自然反向。
2. CSS 关键帧：声明式重复序列。
3. 渐进增强的 view transition：连接新旧渲染状态，并以立即导航作为后备。
4. 手势/弹簧系统，通常由专门库提供：它需要连续输入、速度、中断和物理稳定。
5. WAAPI 或时间线库：运行时成员、取消和分组完成是核心要求。

无论选择哪一层效果，语义状态和减弱动态效果行为都必须保持独立。
