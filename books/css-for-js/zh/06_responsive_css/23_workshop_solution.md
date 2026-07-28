# 响应式商店工作坊解法

这套解法让原本面向桌面的商店同时适应笔记本、平板和手机宽度。代码不依赖特定框架；组件库只需生成相同的 HTML 与 CSS。

原设计采用桌面优先的渐进方式，并根据内容测试得到三个阈值：

```css
/* Laptop and smaller: width <= 81.25em */
/* Tablet and smaller: width <= 59.375em */
/* Phone and smaller: width <= 37.5em */
```

这些数值只是当前设计的起点，不是通用设备边界。

## 一、全局 token

如果透明色需要复用同一颜色，应把颜色通道单独保存：

```css
:root {
  --white-channels: 0deg 0% 100%;
  --gray-100-channels: 185deg 5% 95%;
  --gray-300-channels: 190deg 5% 80%;
  --gray-700-channels: 220deg 5% 40%;
  --gray-900-channels: 220deg 3% 20%;
  --primary-channels: 340deg 65% 47%;
  --secondary-channels: 240deg 60% 63%;

  --color-white: hsl(var(--white-channels));
  --color-gray-100: hsl(var(--gray-100-channels));
  --color-gray-300: hsl(var(--gray-300-channels));
  --color-gray-700: hsl(var(--gray-700-channels));
  --color-gray-900: hsl(var(--gray-900-channels));
  --color-primary: hsl(var(--primary-channels));
  --color-secondary: hsl(var(--secondary-channels));
  --color-backdrop: hsl(var(--gray-700-channels) / 0.8);
}
```

所有组件都能使用自定义属性，但媒体查询条件中的阈值不能由它们替换。

## 二、响应式页头

只使用一个语义化页头。平板宽度下隐藏促销栏，用带可访问名称的图标按钮替换桌面导航，并确保修正后的上边框只出现在平板查询中：

```html
<header class="site-header">
  <div class="super-header">
    <p>Free shipping on domestic orders over $75!</p>
    <a href="/help">Help</a>
  </div>

  <div class="main-header">
    <a class="logo" href="/" aria-label="Sole and Ankle home">S&amp;A</a>

    <nav class="desktop-nav" aria-label="Primary">
      <a href="/sale">Sale</a>
      <a href="/new">New Releases</a>
      <a href="/men">Men</a>
      <a href="/women">Women</a>
      <a href="/kids">Kids</a>
      <a href="/collections">Collections</a>
    </nav>

    <div class="mobile-actions">
      <button aria-label="Open cart">Bag</button>
      <button aria-label="Search">Search</button>
      <button id="open-menu" aria-label="Open menu">Menu</button>
    </div>
  </div>
</header>
```

```css
.super-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-block-size: 2.5rem;
  padding-inline: 2rem;
  color: var(--color-gray-300);
  background: var(--color-gray-900);
}

.super-header p {
  margin-inline-end: auto;
  color: var(--color-white);
}

.main-header {
  display: flex;
  align-items: baseline;
  gap: 3rem;
  padding: 1.125rem 2rem;
  border-block-end: 1px solid var(--color-gray-300);
}

.logo {
  flex: 1;
}

.desktop-nav {
  display: flex;
  gap: clamp(1rem, 9.2vw - 4.5rem, 3.5rem);
  min-inline-size: 0;
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-gutter: stable;
}

.mobile-actions {
  display: none;
}

@media (width <= 59.375em) {
  .super-header,
  .desktop-nav {
    display: none;
  }

  .main-header {
    align-items: center;
    justify-content: space-between;
    border-block-start: 0.25rem solid var(--color-gray-900);
  }

  .logo {
    flex: none;
  }

  .mobile-actions {
    display: flex;
    gap: 2rem;
  }
}

@media (width <= 37.5em) {
  .main-header {
    padding-inline: 1rem;
  }

  .mobile-actions {
    gap: 1rem;
  }
}
```

流体 gap 会推迟溢出，而 `overflow-x: auto` 能确保翻译或编辑后的长标签仍然可访问。

## 三、响应式商品目录

平板宽度下侧边栏消失，但面包屑会移入主标题区域，因此导航仍然可用。只有可选的排序控件会在手机宽度下消失。

```html
<main class="catalog">
  <aside class="catalog-sidebar">
    <nav aria-label="Breadcrumb">Home / Sale / Shoes</nav>
    <nav aria-label="Shoe categories">Category links…</nav>
  </aside>

  <section class="catalog-main">
    <header class="catalog-heading">
      <div>
        <nav class="mobile-breadcrumbs" aria-label="Breadcrumb">
          Home / Sale / Shoes
        </nav>
        <h1>Running</h1>
      </div>
      <label class="sort-control">
        Sort
        <select>
          <option>Newest releases</option>
          <option>Price</option>
        </select>
      </label>
    </header>

    <div class="shoe-grid">Product cards…</div>
  </section>
</main>
```

```css
.catalog {
  display: grid;
  grid-template-columns: 15.5rem minmax(0, 1fr);
  gap: 2rem;
  align-items: start;
}

.mobile-breadcrumbs {
  display: none;
}

.shoe-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 17.2rem), 1fr));
  gap: 2rem;
}

@media (width <= 59.375em) {
  .catalog {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog-sidebar {
    display: none;
  }

  .mobile-breadcrumbs {
    display: block;
  }

  .catalog-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 1rem;
  }
}

@media (width <= 37.5em) {
  .sort-control {
    display: none;
  }
}
```

如果排序是必要功能而不是可选增强，就应把它移入移动菜单或筛选面板，而不能直接删除。

## 四、无障碍移动菜单

原生模态对话框可以提供焦点约束、背景 inert、Escape 关闭和焦点归还：

```html
<dialog id="mobile-menu" aria-labelledby="mobile-menu-title">
  <form method="dialog" class="mobile-menu-panel">
    <header>
      <h2 id="mobile-menu-title">Navigation</h2>
      <button value="close" aria-label="Close menu">×</button>
    </header>

    <nav aria-label="Mobile primary">
      <a href="/sale">Sale</a>
      <a href="/new">New Releases</a>
      <a href="/men">Men</a>
      <a href="/women">Women</a>
      <a href="/kids">Kids</a>
      <a href="/collections">Collections</a>
    </nav>
  </form>
</dialog>

<script>
  const menu = document.querySelector('#mobile-menu');
  document.querySelector('#open-menu')
    .addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', (event) => {
    if (event.target === menu) menu.close();
  });
</script>
```

```css
#mobile-menu {
  position: fixed;
  inset: 0 0 0 auto;
  inline-size: min(20rem, 100%);
  block-size: 100dvh;
  max-inline-size: none;
  max-block-size: none;
  margin: 0;
  padding: 0;
  border: 0;
}

#mobile-menu::backdrop {
  background: var(--color-backdrop);
}

.mobile-menu-panel {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-block-size: 100%;
  padding: 1.5rem 2rem;
}

.mobile-menu-panel nav {
  display: grid;
  gap: 1rem;
}

.mobile-menu-panel a {
  color: var(--color-gray-900);
  font-size: 1.125rem;
  font-weight: 600;
  text-decoration: none;
  text-transform: uppercase;
}
```

使用维护良好的对话框组件同样有效。状态由应用控制还是由组件内部管理属于架构选择，最终呈现的交互仍必须满足相同的无障碍行为。

## 验证清单

- 缓慢缩放页面，检查每个阈值附近以及小数宽度。
- 用较长的翻译标签和 200% 缩放测试页头。
- 确认每个移动端图标都有可访问名称和可见焦点。
- 确认侧边栏消失后，面包屑仍然可用。
- 分别用指针、键盘、Escape 和屏幕阅读器打开、关闭菜单。
- 在动态浏览器控件和屏幕键盘出现时测试移动菜单。
- 用较长商品名、缺失图片和窄容器检查商品网格。
