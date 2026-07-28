# 阅读流

Grid 可以改变视觉位置，而不改变 DOM 顺序。这种能力也带来了无障碍责任：文档按线性顺序阅读时必须仍然有意义。

## 区分三种顺序

一个页面可能同时存在几种相关顺序：

- **DOM 顺序：** 元素在文档中的排列。
- **视觉顺序：** Grid 绘制盒子的位置顺序。
- **顺序导航与阅读顺序：** 键盘焦点和线性呈现使用的次序。

Grid 定位和 `order` 会影响布局与绘制，但 DOM 仍是表达含义的可靠来源。不要依赖 CSS 定位，把结构错误的文档伪装成逻辑正确的页面。

```html
<main class="article-layout">
  <article>Main story</article>
  <aside>Related stories</aside>
</main>

<style>
  .article-layout {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(14rem, 1fr);
    gap: 2rem;
  }

  @media (width < 42rem) {
    .article-layout {
      grid-template-columns: 1fr;
    }
  }
</style>
```

DOM 表达了预期阅读顺序：先正文，再相关材料。在两种尺寸下都不需要视觉重排。

## 显式定位不会改写文档

```html
<div class="dashboard">
  <a class="reports" href="/reports">Reports</a>
  <a class="alerts" href="/alerts">Alerts</a>
  <a class="settings" href="/settings">Settings</a>
</div>

<style>
  .dashboard {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .settings {
    grid-area: 1 / 1;
  }
</style>
```

“Settings” 被绘制在第一个单元格，但在 DOM 中仍是第三个链接。视觉用户看到的顺序可能与键盘用户遇到的顺序不同。这种不一致通常意味着应该调整标记顺序，或重新考虑空间排列。

## 密集放置只适合顺序无关的内容

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-flow: dense;
}

.gallery .wide {
  grid-column: span 2;
}
```

`dense` 会回填空位，因此可能把后面的项目在视觉上放到前面。它适合每项互相独立的装饰图片拼贴，不适合排名结果、操作步骤、对话或控件。

## 渐进增强的 reading-flow 控制

CSS Display Level 4 定义了 `reading-flow`，用于线性导航顺序确实需要跟随视觉网格的场景：

```css
@supports (reading-flow: grid-rows) {
  .dashboard {
    reading-flow: grid-rows;
  }
}
```

`grid-rows` 跟随视觉行顺序，`grid-columns` 跟随列，`grid-order` 跟随被 `order` 调整后的文档顺序。直接子元素还可以用 `reading-order` 加入更早或更晚的序数组。

```css
@supports (reading-order: -1) {
  .dashboard {
    reading-flow: source-order;
  }

  .dashboard .urgent {
    reading-order: -1;
  }
}
```

应把这些属性视为渐进增强：

- 没有它们时，DOM 仍必须有意义；
- 在目标浏览器中测试键盘顺序和辅助技术行为；
- 针对具体的响应式排序问题使用，而不是全局重置；
- 不要把阅读顺序与绘制顺序混为一谈——这些属性不会移动盒子。

## 实用检查流程

发布经过重排的网格之前：

1. 禁用 CSS，从头到尾阅读文档。
2. 不用指针设备，按 Tab 遍历所有交互元素。
3. 在每个断点比较可见顺序和焦点顺序。
4. 确认标题和地标组成合理结构。
5. 如果逻辑上只有一种正确顺序，优先修改 DOM。

最安全的网格，是视觉顺序与文档顺序本来就一致的网格。
