# 裁剪练习

请先独立完成每项任务，再比较完整解答。

## 1. 下落文字

让带高亮背景的标签从顶边逐渐显现，同时向下移动一小段距离。禁用动画时，最终内容仍必须保持可读。

### 解答

```html
<p class="highlighted">A carefully clipped entrance</p>

<style>
  @keyframes unfurl {
    from {
      clip-path: inset(0 0 100% 0);
      transform: translateY(-0.75rem);
    }

    to {
      clip-path: inset(0);
      transform: translateY(0);
    }
  }

  .highlighted {
    inline-size: fit-content;
    padding: 0.75rem 1.25rem;
    border-radius: 0.35rem;
    background: hsl(50deg 100% 70%);
    font: 700 1.25rem/1.2 system-ui;
    animation: unfurl 700ms ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    .highlighted {
      animation: none;
    }
  }
</style>
```

`clip-path: inset(0 0 100% 0)` 会把可见区域向顶边收拢，但不会改变布局。`transform` 增加位移，`both` 则让动画在活动区间之外也应用首尾关键帧。动画被移除后，基础规则仍会完整显示内容。

## 2. 上升的导航标签

创建一个链接，让强调色副本在悬停和键盘焦点时从底部升起。辅助技术不能把重复文字朗读两次。

### 解答

```html
<nav aria-label="Primary">
  <a class="nav-link" href="#work">
    <span>Selected work</span>
    <span class="nav-link__reveal" aria-hidden="true">Selected work</span>
  </a>
</nav>

<style>
  .nav-link {
    position: relative;
    display: inline-block;
    color: hsl(225deg 18% 20%);
    font: 650 1.25rem/1.2 system-ui;
    text-decoration-thickness: 0.12em;
    text-underline-offset: 0.2em;
  }

  .nav-link__reveal {
    position: absolute;
    inset: 0;
    color: hsl(333deg 100% 42%);
    clip-path: inset(100% 0 0);
    filter: drop-shadow(0 0 0.2rem white);
    pointer-events: none;
    transition: clip-path 300ms ease-out;
  }

  .nav-link:is(:hover, :focus-visible) .nav-link__reveal {
    clip-path: inset(0);
  }

  .nav-link:focus-visible {
    outline: 0.2rem solid currentColor;
    outline-offset: 0.25rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .nav-link__reveal {
      transition: none;
    }
  }
</style>
```

第一个 `span` 提供链接的无障碍名称。绝对定位的副本只负责呈现，因此 `aria-hidden="true"` 会防止重复朗读，`pointer-events: none` 则让命中测试仍落在链接上。`:focus-visible` 同时为键盘用户触发显现效果，并提供清晰轮廓。
