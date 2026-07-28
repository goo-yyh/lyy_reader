# 网格区域

命名区域可以让模板直接描述布局形状。对于各分区具有明确含义的页面级布局，它尤其好用。

## 声明区域模板

```html
<div class="page">
  <header>Header</header>
  <nav>Navigation</nav>
  <main>Main content</main>
  <aside>Related</aside>
  <footer>Footer</footer>
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr) 14rem;
    grid-template-areas:
      "header header header"
      "nav    main   aside"
      "footer footer footer";
    gap: 1rem;
  }

  header {
    grid-area: header;
  }

  nav {
    grid-area: nav;
  }

  main {
    grid-area: main;
  }

  aside {
    grid-area: aside;
  }

  footer {
    grid-area: footer;
  }
</style>
```

每个引号字符串代表一行，每个标记代表一列。所有行必须包含相同数量的标记。

重复名称必须组成一个完整矩形。L 形命名区域是无效的，会导致整条 `grid-template-areas` 声明被忽略。

## 空单元格

用一个或多个点表示刻意不命名的单元格：

```css
.layout {
  grid-template-areas:
    "title title actions"
    "body  body  .";
}
```

空白负责分隔标记；连续多个点仍然只表示一个空单元格标记。

## 响应式重排

项目的区域名称保持稳定，因此媒体查询只需改变模板：

```css
@media (width < 48rem) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "nav"
      "main"
      "aside"
      "footer";
  }
}
```

DOM 仍保持合乎逻辑的阅读顺序。移动版模板也遵循该顺序，宽屏模板只改变空间排列。

## 自动生成的网格线名称

命名区域还会生成带 `-start` 和 `-end` 后缀的网格线。名为 `main` 的区域会在两个轴上产生 `main-start` 与 `main-end` 网格线。

```css
.annotation {
  grid-column: main-start / main-end;
}
```

这样，项目无需占据命名区域本身，也能与它的边界对齐。

## 选择区域还是网格线

当设计最适合被理解为一组命名分区时，使用区域。以下情况更适合用网格线定位：

- 大量项目遵循同一重复轨道模式；
- 项目跨越的是某个数量，而不是某个语义区域；
- 多个项目需要重叠；
- 布局包含许多动态隐式行。

两种方式可以共存。区域负责可读的大结构，命名网格线和跨越范围负责局部例外。
