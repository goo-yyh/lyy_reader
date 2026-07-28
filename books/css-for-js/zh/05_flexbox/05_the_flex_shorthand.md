# flex 简写

`flex` 属性按以下顺序设置三个子属性：

```css
.item {
  flex: <flex-grow> <flex-shrink> <flex-basis>;
}
```

使用简写的价值在于：每条声明都会明确设置或重置完整的伸缩策略。

## 常见写法

| 声明 | 展开结果 | 行为 |
| --- | --- | --- |
| `flex: initial` | `0 1 auto` | 使用自动基准尺寸，允许收缩，不增长 |
| `flex: auto` | `1 1 auto` | 使用自动基准尺寸，随后可以增长或收缩 |
| `flex: none` | `0 0 auto` | 使用自动基准尺寸，并保持不可伸缩 |
| `flex: 2 1 12rem` | `2 1 12rem` | 从 `12rem` 开始，增长速度是因子 1 兄弟项目的两倍，收缩因子为 1 |

单个正数属于特殊写法：

```css
.item {
  flex: 1;
}
```

浏览器会把它展开为 `flex: 1 1 0%`。规范描述的是不带百分比的零基准尺寸，但现有实现使用 `0%`。如果 Flex 列的容器高度不确定，两者可能产生差异，因为无法解析的百分比基准尺寸会回退到内容尺寸。

当这项差异会影响布局时，应明确写出三个值。

[MDN `flex` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex)记录了简写语法与展开结果。

## 零基准尺寸与自动基准尺寸

`flex: 1 1 0` 要求算法先把每个项目的起点设为零，再分配自由空间。如果兄弟项目的约束没有介入，相同增长因子会得到相同的最终主轴尺寸。

`flex: 1 1 auto` 则从每个项目相应的 `width`、`height` 或内容尺寸开始。相同增长因子只会给可能并不相同的基准尺寸增加相同份额，因此最终尺寸仍可能不同。

这项差异往往比增长因子本身更重要。

![内容基准与零基准下的 Flexbox 空间分配对比](../../images/05_flexbox_05_01_flex_distributions.jpg)

默认的自动最小尺寸仍然生效。长内容可能阻止设置了相同 `flex: 1` 的列真正等宽；此时需要用 `min-width: 0` 或 `min-height: 0` 明确允许项目小于自动内容最小值。

## 练习：猫咪报纸

创建三个填满整行的等宽栏目，并允许图片和文字随栏目缩小，不要让内容强制产生溢出。

![三栏猫咪报纸](../../images/05_flexbox_05_02_cat_newspaper.png)

```html
<main class="newspaper">
  <article>
    <img src="/images/cat-1.jpg" alt="A tabby cat" />
    <h2>Study: Catnip is good</h2>
    <p>The latest research is excellent news for cats.</p>
  </article>
  <article>
    <img src="/images/cat-2.jpg" alt="A cat near a window" />
    <h2>My journey from the city</h2>
    <p>Rural life offers a remarkable supply of mice.</p>
  </article>
  <article>
    <img src="/images/cat-3.jpg" alt="A cat beside a shelf" />
    <h2>Their trinkets deserve to fall</h2>
    <p>A practical guide to getting a human's attention.</p>
  </article>
</main>
```

```css
* {
  box-sizing: border-box;
}

.newspaper {
  display: flex;
  gap: 1rem;
}

.newspaper article {
  flex: 1 1 0;
  min-width: 0;
}

.newspaper img {
  display: block;
  width: 100%;
  height: auto;
}
```

零基准尺寸让全部可用主轴空间都参与分配；`min-width: 0` 允许文章小于自动内容最小值。响应式图片则会跟随最终栏目宽度。

三个栏目最终会窄到无法顺畅阅读。此时应添加明确的小屏策略，而不是忽略溢出：

```css
@media (max-width: 36rem) {
  .newspaper {
    flex-direction: column;
  }
}
```

等宽栏目并不等于内部内容区域等高。同一 Flex 行中的项目默认会沿交叉轴拉伸到行高，但图片和内部区块如果需要保持一致的视觉区域，仍要有各自的尺寸规则。
