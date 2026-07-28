# 动画编排

动画编排会协调多个效果，让它们共同表达一次状态变化。目标是建立层级和因果关系，而不是让所有元素都动起来。

## 并行、顺序与错峰

大多数界面只需要三种时间关系：

- **并行**效果同时开始，例如背景淡入时对话框上升。
- **顺序**效果等待具有实际意义的前置阶段，例如容器打开后再显示内容。
- **错峰**效果共享一种模式，但开始时间略有偏移。

应根据信息结构选择关系。如果子项目本来就属于已经可见的容器，大幅装饰性延迟只会拖慢界面，并不会解释更多信息。

## 使用索引实现 CSS 错峰

自定义属性可以分配偏移，而不必复制关键帧：

```html
<ul class="results" aria-label="Search results">
  <li style="--item-index: 0">Alpha</li>
  <li style="--item-index: 1">Beta</li>
  <li style="--item-index: 2">Gamma</li>
</ul>
```

```css
@keyframes result-enter {
  from {
    opacity: 0;
    transform: translateY(0.4rem);
  }
}

.results > li {
  animation: result-enter 200ms ease-out both;
  animation-delay:
    calc(min(var(--item-index), 6) * 35ms);
}

@media (prefers-reduced-motion: reduce) {
  .results > li {
    animation: none;
  }
}
```

`min()` 上限可以防止长列表累积过度等待。对于虚拟列表或频繁更新的列表，只动画化刚插入且当前可见的项目通常更清晰。

## 根据真实完成时刻协调

不要使用 JavaScript timeout 猜测 CSS 何时结束。时长可能因媒体查询、主题、浏览器设置或中断而改变。如果一个阶段确实依赖另一个阶段，就观察真实动画对象。

```js
async function waitForAnimations(element, options = {}) {
  const animations = element.getAnimations(options);
  await Promise.allSettled(
    animations.map((animation) => animation.finished)
  );
}
```

`Promise.allSettled` 可以处理取消，而不会让整个组拒绝。应用仍然需要取消令牌或状态检查，防止旧序列在新操作之后提交结果。

许多阶段不需要强制依赖。背景和面板同时开始，比先等待一个结束再播放另一个响应更快。

## 命令式编排

Web Animations API 可以创建协调后的动画组，同时保留明确取消能力：

```js
function createEntrance(root) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion) {
    return {
      finished: Promise.resolve(),
      cancel() {},
    };
  }

  const backdrop = root.querySelector('.modal__backdrop');
  const panel = root.querySelector('.modal__panel');
  const items = root.querySelectorAll('.modal__item');

  const animations = [
    backdrop.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 160, easing: 'linear' }
    ),
    panel.animate(
      [
        { opacity: 0, transform: 'translateY(0.75rem)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 220,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      }
    ),
    ...Array.from(items, (item, index) =>
      item.animate(
        [
          { opacity: 0, transform: 'translateY(0.25rem)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 160,
          delay: 80 + Math.min(index, 5) * 30,
          easing: 'ease-out',
          fill: 'backwards',
        }
      )
    ),
  ];

  return {
    finished: Promise.allSettled(
      animations.map((animation) => animation.finished)
    ),
    cancel() {
      for (const animation of animations) {
        animation.cancel();
      }
    },
  };
}
```

底层 DOM 和 CSS 应当已经表达最终打开状态。这些效果从临时视觉值开始，完成后释放控制权。如果模态框提前关闭，应先调用 `cancel()`，再启动退出序列。

## 组件系统中的编排

保持所有权清晰：

- 父组件拥有阶段：进入中、已打开或退出中。
- 子元素接收索引或延迟令牌。
- 一条统一清理路径取消该阶段创建的全部效果。
- 稳定状态的提交不依赖动画完成。

不要建立由每个子元素拥有一个定时器、再启动下一个子元素的链。这种结构难以取消，元素树变化后还会产生过期回调。

## 练习

为一个包含四个项目的导航列表制作动画。列表应立即淡入；项目以 `30ms` 间隔跟随，并设置上限，让未来新增项目最多等待 `90ms`。减弱动态效果模式下删除全部位移。

## 解答

```css
@keyframes nav-list-enter {
  from { opacity: 0; }
}

@keyframes nav-item-enter {
  from {
    opacity: 0;
    transform: translateX(-0.35rem);
  }
}

.nav-list {
  animation: nav-list-enter 140ms linear;
}

.nav-list > li {
  animation: nav-item-enter 180ms ease-out both;
  animation-delay:
    calc(min(var(--item-index), 3) * 30ms);
}

@media (prefers-reduced-motion: reduce) {
  .nav-list,
  .nav-list > li {
    animation: none;
  }
}
```

容器会立即建立主要状态，短暂且有上限的子元素错峰只增加层级，不会让后续内容无限等待。
