# 滚动容器与滚动口

滚动容器不是“藏在小盒子里的更大空间”。它是一个具有以下组成部分的盒子：

- 包含可达溢出的**可滚动溢出区域**；
- 用来观察该区域的视觉 viewport，即**滚动口**；
- 决定当前可见部分的**滚动位置**。

对于元素滚动容器，滚动口通常与它的 padding box 重合。

```html
<style>
  .messages {
    max-height: 12rem;
    overflow: auto;
    padding: 12px;
    border: 2px solid;
  }
</style>

<section
  class="messages"
  tabindex="0"
  aria-label="Recent messages"
>
  <p>Message one…</p>
  <p>Message two…</p>
  <p>Message three…</p>
  <p>Message four…</p>
</section>
```

受约束的高度让内容有可能溢出。`overflow: auto` 使盒子成为滚动容器；滚动条或触摸手势会改变它的滚动位置。

给重要滚动区域提供名称和键盘焦点路径，可以让用户无需指针也能操作。不要因此添加大量无意义的焦点停靠点。

## 滚动容器、BFC、包含块与裁剪并不相同

这些概念回答不同问题：

| 概念 | 它回答的问题 |
| --- | --- |
| 滚动容器 | 被裁剪的可滚动溢出能否移动到可视区域？ |
| 滚动口 | 通过哪个矩形观察它？ |
| 块格式化上下文 | 块布局、浮动和 margin 交互是否被隔离？ |
| 包含块 | 定位盒子的尺寸和 inset 根据哪个矩形解析？ |
| 溢出裁剪边缘 | 溢出到哪里停止绘制？ |

对于块容器，`overflow: auto`、`scroll` 和 `hidden` 通常会同时创建滚动容器与独立块格式化上下文。它们**不会**自动让该元素成为绝对定位包含块。只有确实需要这种坐标关系时，才添加 `position: relative`。

`overflow: clip` 会创建裁剪，但不会创建滚动容器或格式化上下文。需要格式化上下文副作用时，应添加 `display: flow-root`。

## `hidden` 仍然可以滚动

```html
<style>
  .viewport {
    height: 80px;
    overflow: hidden;
    border: 2px solid;
  }

  .target {
    margin-block-start: 120px;
  }
</style>

<div class="viewport" id="viewport">
  <button class="target" type="button">Target</button>
</div>

<button id="reveal" type="button">Reveal target</button>

<script>
  const viewport = document.querySelector('#viewport');
  const reveal = document.querySelector('#reveal');

  reveal.addEventListener('click', () => {
    viewport.scrollTop = 120;
  });
</script>
```

这里没有普通滚动条，但设置 `scrollTop` 仍然有效。焦点导航和 `scrollIntoView()` 也能移动隐藏溢出的滚动容器。因此，把 `hidden` 描述成仅仅“去掉滚动条的 `scroll`”并不准确：二者都会创建滚动容器，但用户滚动机制和规范行为不同。

## `clip` 完全不能滚动

把上例改为 `overflow: clip` 后，给 `scrollTop` 赋值不会产生效果。盒子不是滚动容器，被裁剪内容也无法通过滚动显示。

这很适合装饰性裁剪：

![两个装饰圆在右边缘被裁剪](../../images/03_rendering_logic_ii_12_01_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

```html
<style>
  .banner {
    overflow-x: clip;
    overflow-y: visible;
    position: relative;
    min-height: 8rem;
    background: mistyrose;
  }

  .circle {
    position: absolute;
    right: -3rem;
    width: 7rem;
    height: 7rem;
    border-radius: 50%;
    background: hotpink;
  }

  .circle.second {
    top: 5rem;
    right: -1rem;
  }
</style>

<section class="banner">
  <span class="circle" aria-hidden="true"></span>
  <span class="circle second" aria-hidden="true"></span>
  <h2>Decorative clipping</h2>
</section>
```

由于 `clip` 和 `visible` 都是不可滚动值，这组取值可以裁剪一条轴，同时让另一条轴的溢出保持可见：

![横向裁剪时纵向溢出仍可见](../../images/03_rendering_logic_ii_12_02_two_decorative_circles_are_cropped_at_the_right_edge_of_the_container.png)

不要把控件或必要文字放到被裁剪区域。由于不存在可用于揭示它们的滚动位置，聚焦后的后代仍可能不可见。

## 为什么 `hidden` 加 `visible` 不能分离两条轴

```css
.does-not-compute-as-written {
  overflow-x: hidden;
  overflow-y: visible;
}
```

因为 `hidden` 是可滚动的 overflow 值，另一条轴上的 `visible` 会计算为 `auto`。元素会管理两条轴上的溢出，并建立滚动容器。

同理，把 `clip` 与 `auto`、`scroll` 或 `hidden` 配对时，`clip` 那一侧会计算为 `hidden`。应检查**计算值**，而不只是源码声明。

## 最近滚动口会影响粘性定位

粘性定位盒子会使用最近祖先滚动容器的滚动口作为粘附参照：

```html
<style>
  .table-wrap {
    max-height: 14rem;
    overflow: auto;
  }

  thead th {
    position: sticky;
    top: 0;
    background: white;
  }
</style>

<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Item</th><th>Status</th></tr>
    </thead>
    <tbody>
      <!-- rows -->
    </tbody>
  </table>
</div>
```

表头会粘在 `.table-wrap` 内，而不是文档 viewport 上。即使 `overflow: hidden` 也可能成为最近滚动容器，所以一个看似无害的祖先声明可能改变 sticky 行为；`overflow: clip` 不会创建这种参照。

## 设计复查清单

- 在期待溢出滚动之前，先约束相应轴。
- 保证滚动区域足够大、易于操作，并在需要时提供键盘访问。
- 除非明确需要始终保留滚动机制，否则优先使用 `auto`。
- 只有在接受程序化或焦点驱动滚动时才使用 `hidden`。
- 只有被裁剪内容确实可以舍弃时才使用 `clip`。
- 排障时始终区分“滚动容器”“滚动口”“格式化上下文”和“包含块”。

CSS Overflow 给出了[滚动溢出与滚动口](https://www.w3.org/TR/css-overflow-3/#scrolling)的正式定义。
