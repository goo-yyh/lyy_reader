# 3D Transform

CSS 元素仍然是平面，但 transform 可以在三维坐标系中定位和旋转这些平面。X 轴正方向向右，Y 轴正方向向下，Z 轴正方向朝向观察者。

```css
.tile {
  transform:
    translate3d(2rem, 1rem, 40px)
    rotateX(12deg)
    rotateY(-20deg);
}
```

函数最终组合成一个 4×4 矩阵，因此顺序仍然重要。

## 透视

没有透视时，平行边不会汇聚，沿 Z 轴的变化也可能难以察觉。`perspective` 属性会给变换后的子元素应用共享投影：

```css
.scene {
  perspective: 800px;
  perspective-origin: 50% 40%;
}
```

较小的正透视距离产生更强的透视缩短，较大距离看起来更平。极小值会造成严重扭曲和数值压力，因此实际界面场景通常会根据自身尺寸选择适中的距离。

`perspective-origin` 会移动观察点，但不会移动子元素本身。

## 属性与函数

以下两种写法不可互换：

```css
.scene {
  perspective: 800px;
}

.scene > .card {
  transform: rotateY(24deg);
}
```

```css
.card {
  transform: perspective(800px) rotateY(24deg);
}
```

属性会从一个共享观察上下文投影元素的变换后子元素。函数则属于单个元素的 transform 列表。一排卡片通常更适合在共同场景上设置一个 perspective 属性，从而保持一致观察点。

## 深度与坐标轴

使用 `translateZ` 沿深度方向移动平面：

```css
.front {
  transform: translateZ(24px);
}

.back {
  transform: translateZ(-24px);
}
```

`rotateX`、`rotateY` 和 `rotateZ` 分别围绕各轴旋转。`rotate3d(x, y, z, angle)` 可以定义任意轴向量。

视觉结果取决于透视、transform 原点和函数顺序。应逐轴构建并检查计算后的 transform，而不是根据一个很长的矩阵猜测。

## 3D Transform 原点

`transform-origin` 可以接受一个可选 Z 偏移：

```css
.lid {
  transform-origin: left center -12px;
  transform: rotateY(-35deg);
}
```

改变原点会改变支点，而不会改变元素的布局位置。当支点和所表达的物体一致时，铰链、门或卡片翻转会更容易理解。

## 背面

当一个平面背向观察者旋转时，默认可以看到其镜像后的反面。`backface-visibility: hidden` 会禁止绘制这个背面：

```css
.face {
  backface-visibility: hidden;
}
```

这只是视觉行为，不是无障碍开关。被隐藏的背面仍可能存在于 DOM 中。除非应用状态还会控制焦点、指针行为和无障碍树，否则不要在两个面上放置重复交互控件。

## 练习

创建一个可访问按钮，在正面与背面设计之间翻转。按钮本身必须是唯一交互控件。减弱动态效果模式应立即切换，而不是旋转。

## 解答

```html
<button class="flip-card" type="button" aria-pressed="false">
  <span class="flip-card__inner" aria-hidden="true">
    <span class="flip-card__face flip-card__front">Question</span>
    <span class="flip-card__face flip-card__back">Answer</span>
  </span>
  <span class="visually-hidden">Question. Show answer</span>
</button>
```

```css
.flip-card {
  width: 12rem;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: 0;
  border-radius: 0.75rem;
  background: transparent;
  perspective: 700px;
  cursor: pointer;
}

.flip-card__inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transform: rotateY(0);
  transition: transform 420ms ease-in-out;
}

.flip-card[aria-pressed='true'] .flip-card__inner {
  transform: rotateY(180deg);
}

.flip-card__face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: inherit;
  backface-visibility: hidden;
}

.flip-card__front {
  color: white;
  background: #2867a3;
}

.flip-card__back {
  color: #17324d;
  background: #dcecff;
  transform: rotateY(180deg);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .flip-card__inner {
    transition: none;
  }
}
```

```js
const card = document.querySelector('.flip-card');
const label = card.querySelector('.visually-hidden');

card.addEventListener('click', () => {
  const pressed = card.getAttribute('aria-pressed') === 'true';
  const nextPressed = !pressed;

  card.setAttribute('aria-pressed', String(nextPressed));
  label.textContent = nextPressed
    ? 'Answer. Show question'
    : 'Question. Show answer';
});
```

两个视觉面都对辅助技术隐藏。一个按钮负责焦点，并通过无障碍标签暴露当前操作。
