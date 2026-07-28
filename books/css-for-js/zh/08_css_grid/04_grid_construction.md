# 构建网格

构建网格，就是选择组成布局的轨道。通常我们会显式定义列，让行随内容增长；不过两个轴都既可以是显式的，也可以是隐式的。

## 固定轨道、内在轨道与弹性轨道

```html
<div class="layout">
  <aside>Tools</aside>
  <main>Document</main>
  <aside>Inspector</aside>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) max-content;
    gap: 1rem;
  }
</style>
```

这三列使用了三类尺寸：

- `12rem` 是固定轨道。
- `max-content` 是根据内容决定尺寸的内在轨道。
- `minmax(0, 1fr)` 是弹性轨道：它可以缩小到零，并分得一部分剩余空间。

`fr` 并不代表容器的百分比。Grid 会先处理固定轨道、内容的内在贡献以及间距，然后才把自由空间分给弹性轨道。

```css
.three-columns {
  grid-template-columns: 10rem 2fr 1fr;
}
```

扣除固定列和间距后，第二条弹性轨道获得自由空间的三分之二，第三条获得三分之一。内容的最小尺寸仍可能把轨道撑宽，因此对于需要收缩的内容，`minmax(0, 1fr)` 往往比裸 `1fr` 更安全。

## 显式列与隐式行

```html
<ol class="results">
  <li>Alpha</li>
  <li>Beta</li>
  <li>Gamma</li>
  <li>Delta</li>
  <li>Epsilon</li>
</ol>

<style>
  .results {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(4rem, auto);
    gap: 0.75rem;
  }
</style>
```

三列属于显式网格。自动放置需要两行，因此会创建隐式行。`minmax(4rem, auto)` 让每行至少高 `4rem`，同时允许较高内容将其撑开。

`grid-auto-rows` 还可以包含一个重复模式：

```css
.striped {
  grid-auto-rows: 3rem 5rem;
}
```

隐式行会依次使用 `3rem`、`5rem`、`3rem`、`5rem`，不断循环。

![A grid overlay showing constructed tracks](../../images/08_css_grid_04_03_screenshot_of_the_css_grid_devtools_showing_the_above_grid_with_grid_annotations.png)

## 显式行

如果设计本身规定了明确的行结构，就应该显式定义行：

```html
<div class="app-shell">
  <header>Header</header>
  <main>Scrollable workspace</main>
  <footer>Status</footer>
</div>

<style>
  .app-shell {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    height: 100dvh;
  }

  .app-shell main {
    overflow: auto;
  }
</style>
```

容器有确定高度，因此中间的 `1fr` 行可以占据剩余高度。`minmax(0, 1fr)` 允许滚动项目缩小到内容尺寸以下。

## 放置项目可以扩展网格

项目可以指定显式网格之外的网格线：

```html
<div class="board">
  <div class="note">Placed in an implicit column</div>
</div>

<style>
  .board {
    display: grid;
    grid-template-columns: repeat(2, 8rem);
    grid-auto-columns: 6rem;
  }

  .note {
    grid-column: 4;
  }
</style>
```

显式网格拥有第 1–3 条线。把 `.note` 放到第 4 列需要第 4、5 条线，因此 Grid 会创建隐式列。刻意使用时这很强大；如果只是拼写错误，就会十分隐蔽。当页面出现意外的横向空间时，应检查网格叠加层。

## 间距属于网格

```html
<div class="cards">
  <article>A</article>
  <article>B</article>
  <article>C</article>
</div>

<style>
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 1.5rem;
    row-gap: 1rem;
  }
</style>
```

简写形式是 `gap: <row-gap> <column-gap>`。间距只出现在轨道之间，因此不会给网格外缘增加多余空白。`fr` 轨道分配剩余空间之前，间距也会先占用空间。

## 重复轨道模式

![A sketch of a weekly planner](../../images/08_css_grid_04_04_a_handdrawn_sketch_of_a_weekly_planner.png)

![The planner annotated with its columns](../../images/08_css_grid_04_05_the_same_sketch_but_with_annotations_for_the_columns.png)

`repeat()` 可以减少重复书写，但不会改变最终网格：

```css
.planner {
  grid-template-columns: 5rem repeat(5, minmax(7rem, 1fr));
}
```

它也能重复一整组模式，包括命名网格线：

```css
.schedule {
  grid-template-columns: [times] 5rem repeat(5, [day-start] 1fr [day-end]);
}
```

整数重复会创建已知数量的显式轨道。后续会讲到的 `auto-fill` 与 `auto-fit`，则会根据可用空间决定重复次数。

## 练习：蒙德里安构图

创建一幅四列三行的构图。大红色面板跨两列、两行；黑色间隙分隔所有色块。

![A Mondrian-inspired grid composition](../../images/08_css_grid_04_06_a_website_in_the_style_of_piet_mondrian.png)

这是纯视觉练习，可以从不带内容语义的装饰盒子开始：

```html
<div class="mondrian" aria-label="Abstract geometric composition">
  <div class="panel red"></div>
  <div class="panel cream-a"></div>
  <div class="panel blue"></div>
  <div class="panel cream-b"></div>
  <div class="panel yellow"></div>
  <div class="panel dark"></div>
</div>
```

一份完整解法如下：

```css
.mondrian {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 1fr 0.7fr;
  grid-template-rows: 8rem 6rem 5rem;
  gap: 0.75rem;
  max-width: 42rem;
  padding: 0.75rem;
  background: #151515;
}

.panel {
  min-width: 0;
  background: #f4eedf;
}

.red {
  grid-area: 1 / 1 / 3 / 3;
  background: #d7352a;
}

.cream-a {
  grid-column: 3 / 5;
}

.blue {
  grid-area: 2 / 4 / 4 / 5;
  background: #2457a6;
}

.cream-b {
  grid-area: 2 / 3 / 4 / 4;
}

.yellow {
  grid-column: 1;
  background: #f1cb3a;
}

.dark {
  grid-column: 2;
  background: #252525;
}
```

关键不是逐个调整面板宽度，而是用网格线和跨越范围描述整幅构图。

## 练习：日历

构建一份七列日历。每个日期都是 `2rem` 的正方形，外边框必须恰好包住网格。

![A 30-day calendar](../../images/08_css_grid_04_07_a_small_calendar_showing_30_days_in_an_unnamed_month.png)

```html
<ol class="calendar" aria-label="Month">
  <li>1</li>
  <li>2</li>
  <li>3</li>
  <li>4</li>
  <li>5</li>
  <li>6</li>
  <li>7</li>
  <li>8</li>
  <li>9</li>
  <li>10</li>
  <li>11</li>
  <li>12</li>
  <li>13</li>
  <li>14</li>
  <li>15</li>
  <li>16</li>
  <li>17</li>
  <li>18</li>
  <li>19</li>
  <li>20</li>
  <li>21</li>
  <li>22</li>
  <li>23</li>
  <li>24</li>
  <li>25</li>
  <li>26</li>
  <li>27</li>
  <li>28</li>
  <li>29</li>
  <li>30</li>
</ol>
```

```css
.calendar {
  display: grid;
  grid-template-columns: repeat(7, 2rem);
  grid-auto-rows: 2rem;
  width: max-content;
  margin: 0;
  padding: 0;
  border: 0.25rem solid #222;
  list-style: none;
}

.calendar li {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  border-right: 1px solid #888;
  border-bottom: 1px solid #888;
}

.calendar li:nth-child(7n) {
  border-right: 0;
}

.calendar li:nth-last-child(-n + 2) {
  border-bottom: 0;
}
```

`width: max-content` 会让日历围绕七条固定轨道收缩包裹。最后一行只有 29 和 30，因此末尾选择器只移除它们的下边框，不需要假装空单元格也是元素。
