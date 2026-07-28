# 固定定位

`position: fixed` 会让盒子脱离常规流，并把它放进一个**固定定位包含块**。如果没有祖先建立这种包含块，它就以布局 viewport 为基础，因此文档滚动时盒子仍停留在原位置。

```html
<style>
  .help-button {
    position: fixed;
    right: max(24px, env(safe-area-inset-right));
    bottom: max(24px, env(safe-area-inset-bottom));
  }
</style>

<button class="help-button" type="button">
  Help
</button>
```

在支持的设备上，安全区域环境变量会让按钮避开屏幕缺口和系统界面。

## 脱离常规流与 inset 行为

与绝对定位盒子一样，固定定位盒子不会预留空间：

```css
.site-banner {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
}

main {
  /* Reserve space intentionally if the banner covers content. */
  padding-block-start: var(--banner-height);
}
```

不要假设文档其余部分会主动让开。如果横幅高度是动态的，应优先让它留在常规流中，或明确测量并暴露其尺寸。

如果某条轴两端的 inset 都是 `auto`，固定定位会根据盒子原本参与布局的位置推导静态位置。盒子仍脱离常规流，并固定在其包含块上；不过显式 inset 更容易理解和维护。

绝对定位的拉伸和居中规则同样适用：

```css
.viewport-scrim {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 0.5);
}

.legacy-panel {
  position: fixed;
  inset: 0;
  width: min(32rem, calc(100% - 32px));
  height: min(24rem, calc(100dvh - 32px));
  margin: auto;
}
```

对于真正的模态框，应尽量优先使用 `<dialog>.showModal()`。它会提供顶层放置与模态行为，而固定定位 `<div>` 不会。

## fixed 并不总等于固定在 viewport

多种属性都可能让祖先建立固定定位包含块。常见例子包括：

- `transform`，以及独立的 `translate`、`rotate` 和 `scale` 属性；
- `perspective`；
- 当前浏览器实现中的 `filter` 和 `backdrop-filter`；
- `contain: layout`、`contain: paint`、`contain: content` 或 `contain: strict`；
- `content-visibility: auto`；
- 能预告上述效果的 `will-change` 值。

```html
<style>
  .panel {
    transform: translateX(0);
    height: 240px;
    overflow: auto;
    border: 3px solid;
  }

  .save-button {
    position: fixed;
    right: 8px;
    bottom: 8px;
  }

  .spacer {
    height: 600px;
  }
</style>

<section class="panel">
  <div class="spacer"></div>
  <button class="save-button" type="button">Save</button>
</section>
```

恒等 transform 仍会改变布局语义。`.panel` 成为按钮的包含块，按钮会随面板的滚动内容移动，行为近似绝对定位后代。

transform 和 containment 的这种行为有规范定义；某些效果的细节在不同引擎间曾有差异。如果依赖不常见的触发条件，应测试需要支持的浏览器。

## 排查被祖先捕获的 fixed 元素

需要检查每一层祖先。下面的辅助函数会报告常见嫌疑项，但它不能取代规范和 DevTools：

```js
function findFixedPositionSuspects(element) {
  const suspects = [];
  let ancestor = element?.parentElement;
  const differsFromNone = (value) =>
    Boolean(value && value !== 'none');

  while (ancestor) {
    const style = getComputedStyle(ancestor);
    const reasons = [];

    if (differsFromNone(style.transform)) reasons.push('transform');
    if (differsFromNone(style.translate)) reasons.push('translate');
    if (differsFromNone(style.rotate)) reasons.push('rotate');
    if (differsFromNone(style.scale)) reasons.push('scale');
    if (differsFromNone(style.perspective)) reasons.push('perspective');
    if (differsFromNone(style.filter)) reasons.push('filter');
    if (differsFromNone(style.backdropFilter)) {
      reasons.push('backdrop-filter');
    }
    if (style.contentVisibility === 'auto') reasons.push('content-visibility');

    const contain = style.contain.split(/\s+/);
    if (
      contain.some((value) =>
        ['layout', 'paint', 'content', 'strict'].includes(value)
      )
    ) {
      reasons.push('contain');
    }

    const willChange = style.willChange
      .split(',')
      .map((value) => value.trim());
    if (
      willChange.some((value) =>
        [
          'transform',
          'translate',
          'rotate',
          'scale',
          'perspective',
          'filter',
          'backdrop-filter',
          'contain',
        ].includes(value)
      )
    ) {
      reasons.push('will-change');
    }

    if (reasons.length > 0) {
      suspects.push({ element: ancestor, reasons });
    }

    ancestor = ancestor.parentElement;
  }

  return suspects;
}

const target = document.querySelector('.save-button');
console.table(findFixedPositionSuspects(target));
```

找到嫌疑祖先后：

1. 在计算样式中确认它，并临时禁用声明验证。
2. 如果声明没有必要，就移除它。
3. 如果组件架构允许，把 fixed 元素移动到该祖先之外的 DOM 目标。
4. 如果使用 React Portal，要记住只有当 **Portal 目标**位于问题祖先之外时才有帮助。
5. 如果界面本质上是对话框或 popover，考虑使用原生顶层原语。

## viewport 与打印注意事项

- 固定内容可能遮住放大后的文字、浏览器控件或屏幕键盘。应约束尺寸，并确保关键控件始终可达。
- 对许多全高界面，`100dvh` 比旧的 `100vh` 更能跟随动态 viewport，但内容仍应允许滚动。
- 在分页媒体中，固定定位盒子与页面区域关联，可能在每一页重复。如果不希望如此，应编写打印样式。
- 放在固定定位包含块之外的部分可能无法通过文档滚动到达。

当前包含块定义见 [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#def-cb)。
