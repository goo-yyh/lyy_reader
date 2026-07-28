# 层叠上下文

当盒子重叠时，浏览器会按照绘制顺序处理。`z-index` 会参与这个顺序，但页面上的所有元素并不会共享一条全局数字轴。

关键抽象是**层叠上下文**：它内部的内容先一起完成绘制，然后作为一个不可拆分的原子项目，参与父层叠上下文的排序。

## 默认绘制顺序

在没有显式层级的简单重叠中，树顺序通常决定可比较盒子中谁后绘制：

```html
<style>
  .box {
    position: relative;
    width: 80px;
    height: 80px;
    border: 3px solid;
    background: silver;
  }

  .second {
    margin-block-start: -40px;
    margin-inline-start: 40px;
    background: hotpink;
  }
</style>

<div class="box">A</div>
<div class="box second">B</div>
```

第二个盒子在第一个之后绘制，因此会盖住它。只有当这些盒子位于同一层叠上下文、同一绘制类别时，这条捷径才适用。CSS 绘制顺序还会区分背景、边框、常规流内容、浮动、定位后代和子层叠上下文。

在一个层叠上下文内，可以用下面这个简化的由后向前模型理解：

1. 当前上下文自身的背景和边框；
2. 层级为负的后代层叠上下文；
3. 常规流内容及其他非定位绘制阶段；
4. `auto` 或层级 `0` 的定位后代；
5. 层级为正的后代层叠上下文。

完整顺序还包含更多细节，尤其涉及行内内容和浮动。只要简化口诀与渲染结果冲突，就应检查真正的层叠上下文，而不是继续套用“DOM 靠后就一定在上面”。

## `z-index` 只在局部比较

对于定位盒子，整数 `z-index` 会设置层级并建立层叠上下文：

```html
<style>
  .first {
    position: relative;
    z-index: 2;
  }

  .second {
    position: relative;
    z-index: 1;
  }
</style>

<div class="first">Painted above level 1</div>
<div class="second">Painted at level 1</div>
```

Flex 和 Grid 项目即使没有非静态 `position`，也可以使用 `z-index`。

`z-index: auto` 与 `z-index: 0` 在兄弟元素之间可能看起来相同，但它们并不等价：

```css
.does-not-isolate {
  position: relative;
  z-index: auto;
}

.creates-context {
  position: relative;
  z-index: 0;
}
```

对于相对定位或绝对定位盒子，`auto` 通常会让后代层叠上下文继续参与当前上下文；包括 `0` 在内的整数则会建立新的原子上下文。固定定位和粘性定位盒子即使 `z-index` 为 `auto`，也会建立层叠上下文。

## 为什么极大的数字仍会失败

```html
<style>
  header {
    position: relative;
    z-index: 2;
    min-height: 64px;
    background: peachpuff;
  }

  main {
    position: relative;
    z-index: 1;
  }

  .tooltip {
    position: absolute;
    z-index: 999999;
    top: -20px;
    left: 24px;
    padding: 8px;
    background: white;
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.25);
  }
</style>

<header>Header at level 2</header>
<main>
  <span class="tooltip">Tooltip inside level 1</span>
  <p>Main content</p>
</main>
```

`.tooltip` 可以压过 `main` **内部**的其他后代，但整个 `main` 上下文会在父级与 `header` 比较。层级 `1` 低于层级 `2`，所以任何后代数字都无法把 tooltip 提升到 header 上方。

可以把它想象成嵌套文件夹：

```text
root stacking context
├── main context (z-index: 1)
│   └── tooltip context (z-index: 999999)
└── header context (z-index: 2)
```

父级先排列两个文件夹，绝不会直接拿 `999999` 与 `2` 比较。

## 建立层叠上下文的常见方式

根元素会建立层叠上下文。其他常见触发条件包括：

- 定位元素的 `z-index` 不是 `auto`；
- `position: fixed` 或 `position: sticky`；
- Flex 或 Grid 项目的 `z-index` 不是 `auto`；
- `opacity` 小于 `1`；
- 非 `none` 的 `transform`、`scale`、`rotate` 或 `translate`；
- `filter`、`backdrop-filter`、`perspective`、`clip-path` 或 `mask`；
- 非 `normal` 的 `mix-blend-mode`；
- `isolation: isolate`；
- 布局包含或绘制包含；
- 能预告相关属性变化的 `will-change`；
- 被放入浏览器的**顶层**，例如打开的模态对话框或 popover。

其中一些声明还会建立包含块或格式化上下文；那是彼此独立的副作用。

## 负层级

负整数是有效值：

```css
.decoration {
  position: absolute;
  z-index: -1;
}
```

但它不能可靠地表示“放到父元素后面”。负层级的子上下文会在自身层叠上下文的背景和边框之后绘制，而且无法逃出这个上下文。如果没有刻意建立局部上下文，它可能跑到无关祖先或页面背景后面。

对于局部装饰，应显式建立边界：

```css
.card {
  position: relative;
  isolation: isolate;
}

.card::before {
  content: "";
  position: absolute;
  inset: 8px;
  z-index: -1;
  background: lavender;
}
```

## 排障步骤

当 `z-index` 看起来没有效果时：

1. 确认属性适用：元素是否为定位元素，或是否为 Flex/Grid 项目？
2. 找到该元素和覆盖它的元素分别属于哪个层叠上下文。
3. 找出建立每个上下文的声明。
4. 在双方最近的共同父上下文中比较**兄弟上下文**。
5. 删除无意添加的触发条件，例如恒等 transform 或小于 1 的 opacity。
6. 在可用时使用 DevTools 的 Layers 或层叠上下文视图。

不要通过不断增大全局数字来掩盖局部模型错误。先确定哪些组应该被允许彼此竞争。

规范绘制顺序详见 [CSS 2 附录 E](https://www.w3.org/TR/CSS2/zindex.html)，定位盒子的更新见 [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/#painting-order)。
