# 流式网格

流式网格会根据自己实际获得的空间改变轨道数量和宽度。对于卡片集合，它通常可以减少媒体查询，同时保留有意义的卡片最小尺寸。

## 先理解内在尺寸

Grid 的轨道尺寸计算会结合可用空间与每个项目的内在贡献：

- `min-content` 大致表示在不造成可避免溢出的前提下，内容能达到的最窄尺寸。
- `max-content` 表示理想的不换行尺寸。
- `fit-content(limit)` 会向 `max-content` 增长，但在空间允许时不会超过给定上限。
- `auto` 使用与内容相关的最小和最大行为。

```html
<div class="toolbar">
  <strong>Project Atlas</strong>
  <span>Three selected items</span>
  <button>Export report</button>
</div>

<style>
  .toolbar {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr) fit-content(12rem);
    gap: 1rem;
  }
</style>
```

中间轨道吸收剩余空间，并允许继续收缩；两侧轨道则与各自内容保持关联。

## 用 minmax() 定义范围

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(12rem, 1fr));
  gap: 1rem;
}
```

每条卡片轨道至少希望有 `12rem`，并可以增长为自由空间中的等份。由于重复次数固定为三，如果容器装不下三条最小轨道和两处间距，网格就会溢出。

`minmax()` 不会自动增减列数。要实现这一点，需要使用自动重复。

## auto-fill

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
}
```

当容器在行内轴上有确定或受约束的尺寸时，`auto-fill` 会按照轨道最小尺寸创建尽可能多的重复轨道。如果项目少于轨道数，空轨道仍会保留并参与尺寸计算。

当设计需要保留稳定空位时，这很有用，例如允许空缺的日程表。

## auto-fit

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 1rem;
}
```

`auto-fit` 起初与 `auto-fill` 相同，但会在项目放置后折叠空的重复轨道，相邻间距也会一并折叠。已有卡片因此会扩展到原本属于空列的空间。

一条简洁判断规则：

- 空插槽应该保留时，选择 `auto-fill`；
- 已有项目应该伸展到未使用插槽时，选择 `auto-fit`。

当生成的所有轨道都有项目占据时，二者的几何结果相同。

## 保护极窄容器

常见写法有一个边界情况：`12rem` 这个最小值本身可能比极窄容器还宽。可以把容器限制写进最小值：

```css
.cards {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 1rem;
}
```

`min(100%, 12rem)` 表示“优先采用 `12rem` 最小值，但绝不让最小值宽于网格容器”。

`1fr` 放在 `minmax()` 的最大值位置是合法的；弹性值不能放在最小值位置。

## 完整的卡片网格

```html
<section class="cards" aria-label="Team">
  <article>
    <h2>Ada</h2>
    <p>Design systems</p>
  </article>
  <article>
    <h2>Lin</h2>
    <p>Accessibility engineering</p>
  </article>
  <article>
    <h2>Sam</h2>
    <p>Performance</p>
  </article>
</section>

<style>
  .cards {
    display: grid;
    grid-template-columns:
      repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: clamp(0.75rem, 2vw, 1.5rem);
  }

  .cards article {
    min-width: 0;
    padding: 1rem;
    border: 1px solid #bbb;
    border-radius: 0.75rem;
  }
</style>
```

布局响应的是这个区块自身的宽度，不一定是视口宽度。因此它也能在侧栏、分栏面板或组件容器中正常工作。

## 选择流式布局还是断点

如果决策完全是几何问题——“只要能再放下一张可接受宽度的卡片，就增加一列”——使用流式重复。

如果设计含义发生明显变化，则使用媒体查询或容器查询：

- 导航控件改变形式；
- 阅读顺序或层级发生变化；
- 卡片从横向切换为纵向；
- 可接受的最小尺寸不只取决于可用宽度。

流式技术也能与断点组合：

```css
.gallery {
  --card-min: 11rem;
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, var(--card-min)), 1fr));
  gap: 1rem;
}

@media (width >= 64rem) {
  .gallery {
    --card-min: 16rem;
  }
}
```

## 避免网格被内容撑爆

超长 URL、代码或不可断行标签仍可能强迫轨道变宽。裸 `1fr` 带有自动最小值，通常会受 `min-content` 影响。应该在正确层级应用修复：

```css
.layout {
  grid-template-columns: minmax(0, 1fr) 18rem;
}

.layout > main {
  min-width: 0;
}

.layout pre {
  overflow: auto;
}
```

轨道允许收缩，项目也允许收缩，而真正很宽的内容负责自己的滚动条。“流式”并不表示任何东西都永远不会溢出，而是布局对适配拥有明确、理解内容的规则。
