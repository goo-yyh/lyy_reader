# 定位布局排障

把每种机制分开检查后，定位问题就会变得可控。应从最终渲染 DOM 与计算样式出发，依次确认：

1. 是否参与常规流；
2. 对应的包含块；
3. 最近滚动容器与滚动口；
4. 层叠上下文树；
5. 每一处裁剪边界；
6. 元素是否经过 Portal，或是否被提升到顶层。

## sticky 没有粘住

### 滚动轴上没有 inset

```css
.header {
  position: sticky;
  top: 0;
}
```

如果某条轴上没有非 `auto` inset，sticky 在该轴上的行为与相对定位相同。

### 意外祖先成为滚动容器

`overflow: auto`、`scroll` 或 `hidden` 都可能创建最近滚动容器。sticky 盒子随后会参照该祖先的滚动口，而不是文档：

```js
function findScrollAncestors(element) {
  const matches = [];
  let ancestor = element?.parentElement;

  while (ancestor) {
    const style = getComputedStyle(ancestor);
    const values = [style.overflowX, style.overflowY];
    const scrollable = values.some((value) =>
      ['auto', 'scroll', 'hidden'].includes(value)
    );

    if (scrollable) {
      matches.push({
        element: ancestor,
        overflowX: style.overflowX,
        overflowY: style.overflowY,
        clientHeight: ancestor.clientHeight,
        scrollHeight: ancestor.scrollHeight,
      });
    }

    ancestor = ancestor.parentElement;
  }

  return matches;
}

const sticky = document.querySelector('.header');
console.table(findScrollAncestors(sticky));
```

第一个匹配项就是最近滚动容器。它可能没有可见滚动条，也可能根本没有实际溢出。如果某个祖先使用 `hidden` 只是为了装饰裁剪，`clip` 可能更合适——前提是没有交互内容依赖程序化滚动。

### 没有移动距离

sticky 盒子仍受包含块约束。如果父元素并不比 sticky 盒子高，它就无处可移动。应把粘性定位放到真正需要保持可见的区域，或调整 section 结构。

### Flexbox 或 Grid 拉伸

交叉轴拉伸可能让粘性侧栏与容器一样高：

```css
.layout {
  display: flex;
  align-items: flex-start;
}

.sidebar {
  position: sticky;
  top: 16px;
  align-self: flex-start;
}
```

应检查最终使用尺寸，而不是继续添加 inset。

### 被其他图层覆盖

sticky 盒子会建立层叠上下文。如果 header 移动正常却消失在内容下方，应比较它与覆盖者所属的上下文：

```css
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: white;
}
```

不透明背景可以防止滚动文字透出；只有当相关上下文可比较时，`z-index` 才有帮助。

## fixed 表现得像 absolute

检查祖先的 transform、独立 transform 属性、perspective、filter、containment、`content-visibility` 和相关 `will-change`。任何合格祖先都可能建立固定定位包含块。

临时禁用嫌疑声明。如果盒子恢复为 viewport-fixed，就移除不必要的触发条件，或把 fixed 元素 DOM 节点移动到该祖先之外。只有 Portal 目标在外部时，Portal 才有帮助。

诊断辅助函数与完整模型见[固定定位](./10_fixed_positioning.md)。

## 极大的 `z-index` 仍然失败

元素通常被困在更低的父层叠上下文中：

```text
root
├── content context (z-index: 1)
│   └── tooltip (z-index: 999999)
└── header context (z-index: 2)
```

真正应该比较的是 `content` 与 `header`，而不是 `tooltip` 与 `header`。应修正上下文边界、DOM 放置或组件架构，而不是继续增大后代数字。

还要确认 `z-index` 是否适用。它适用于定位盒子和 Flex/Grid 项目，但不适用于这些情况之外的普通静态块。

## 溢出被意外裁剪

先检查计算后的 `overflow-x` 和 `overflow-y`；两轴联动可能把源码中的 `visible` 计算成 `auto`，或把 `clip` 计算成 `hidden`。

然后确认盒子的包含块位于裁剪祖先内部还是外部。当裁剪祖先位于绝对定位盒子与其包含块之间时，绝对定位后代存在一条旧裁剪例外。不要在生产覆盖层中依赖它。

最后检查：

- `contain: paint`；
- `clip-path` 与 mask；
- 会建立新包含块的 transform；
- 顶层状态；
- 最终 Portal 目标。

`z-index` 无法撤销裁剪。

## 文档出现意外横向滚动

首先找到视觉矩形或可滚动溢出超出 viewport 的元素。常见原因包括：

- `width: 100vw`；
- 固定像素宽度；
- 不可断开的内容；
- 缺少 `max-width: 100%` 的媒体；
- Flex/Grid 自动最小尺寸；
- 负 margin；
- 被平移的装饰。

应修正源头。给 `html` 或 `body` 设置 `overflow-x: hidden` 可能裁剪焦点指示器、改变 sticky 行为，并隐藏必要内容。

## Portal 内容仍然被困住

应检查物理 DOM，而不是组件源码。Portal 目标如果仍在被裁剪或低层级祖先内，Portal 内容就依然被困住。移出一个问题祖先后，目标也可能仍位于另一个问题祖先中。

还要记住，Portal 不会创建顶层条目。如果界面符合原生 dialog 或 popover 行为，应使用对应原语。

## 模态框或 popover 位于普通内容后面

确认它的打开方式：

- `<dialog open>` 会在普通文档层叠中显示非模态对话框。
- `dialog.show()` 也会打开非模态对话框。
- `dialog.showModal()` 会把它提升到顶层，并让文档其余部分变为 inert。
- `showPopover()` 或 `popovertarget` 控件会在 popover 打开时把它提升到顶层。

添加 `z-index` 不能把普通元素变成顶层元素。

## 严谨的测试循环

1. 在不改变触发问题的 DOM 关系前提下缩小案例。
2. 记录计算后的 `position`、inset、overflow、transform、containment 和 `z-index`。
3. 分别画出包含块树、滚动容器树与层叠上下文树。
4. 每次只切换一条嫌疑声明。
5. 测试滚动、键盘焦点、缩放和长内容，而不只看静态截图。
6. 依赖规范边缘情况时，在所有支持引擎中验证。

目标是找到产生结果的具体算法，再修改最小且相关的边界。
