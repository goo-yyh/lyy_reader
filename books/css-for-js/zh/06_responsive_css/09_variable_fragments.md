# 组合自定义属性片段

自定义属性既可以保存完整值，也可以只保存较大值中的一个片段。替换发生在使用 `var()` 的位置，因此只要插入全部片段后形成的最终声明有效即可。

```css
.callout {
  --border-width: 0.25rem;
  --border-style: dashed;
  --border-color: goldenrod;

  border:
    var(--border-width)
    var(--border-style)
    var(--border-color);
}
```

当多个 token 共享同一个通道时，片段尤其有用：

```css
:root {
  --primary-hue: 245deg;
  --primary-chroma: 90%;

  --color-primary: hsl(
    var(--primary-hue) var(--primary-chroma) 50%
  );
  --color-primary-light: hsl(
    var(--primary-hue) var(--primary-chroma) 70%
  );
  --color-primary-dark: hsl(
    var(--primary-hue) var(--primary-chroma) 30%
  );
}
```

这样可以减少重复，但也会让所有衍生颜色绑定在同一种颜色模型上。如果明确列出设计 token 更容易理解，就不要为了“数学化”而建立复杂代数。每次改变衍生色板后都要重新检查对比度；数学关系并不自动保证可访问的视觉关系。

## 练习一：色阶

每种色相只定义一次，然后分别为主色和辅助色生成三个明度等级与三个透明度等级。

### 解法

```css
:root {
  --gray-hue: 270deg;
  --primary-hue: 245deg;
  --secondary-hue: 350deg;

  --color-gray-100: hsl(var(--gray-hue) 20% 95%);
  --color-gray-300: hsl(var(--gray-hue) 10% 75%);
  --color-gray-500: hsl(var(--gray-hue) 5% 50%);
  --color-gray-700: hsl(var(--gray-hue) 10% 30%);
  --color-gray-900: hsl(var(--gray-hue) 15% 15%);

  --color-primary: hsl(var(--primary-hue) 90% 50%);
  --color-primary-light: hsl(var(--primary-hue) 90% 70%);
  --color-primary-dark: hsl(var(--primary-hue) 90% 30%);
  --color-primary-alpha-30: hsl(var(--primary-hue) 90% 50% / 0.3);
  --color-primary-alpha-50: hsl(var(--primary-hue) 90% 50% / 0.5);
  --color-primary-alpha-70: hsl(var(--primary-hue) 90% 50% / 0.7);

  --color-secondary: hsl(var(--secondary-hue) 95% 50%);
  --color-secondary-light: hsl(var(--secondary-hue) 95% 70%);
  --color-secondary-dark: hsl(var(--secondary-hue) 95% 30%);
  --color-secondary-alpha-30: hsl(var(--secondary-hue) 95% 50% / 0.3);
  --color-secondary-alpha-50: hsl(var(--secondary-hue) 95% 50% / 0.5);
  --color-secondary-alpha-70: hsl(var(--secondary-hue) 95% 50% / 0.7);
}
```

从 `100` 到 `900` 的编号色阶为插入中间值留出了空间。命名应在整个系统中保持一致；透明度名称若直接对应 30% 这样的实际数值，`alpha-30` 会比含糊编号更清楚。

## 练习二：浅色与深色主题

创建表示表面、文字和链接的语义 token。组件规则保持不变，只在偏好查询中替换 token 值。

### 解法

```html
<main>
  <h1>Artificial Plants</h1>
  <p>Bring the vibrance of plants indoors without the maintenance.</p>
  <a href="/plants">Browse plants</a>
</main>
```

```css
:root {
  color-scheme: light dark;
  --surface: hsl(250deg 10% 92%);
  --text: hsl(250deg 20% 18%);
  --link: hsl(250deg 85% 42%);
}

body {
  background: var(--surface);
  color: var(--text);
}

a {
  color: var(--link);
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface: hsl(250deg 15% 12%);
    --text: hsl(250deg 15% 90%);
    --link: hsl(250deg 100% 78%);
  }
}
```

先用开发者工具的渲染模拟分别检查两种方案，再单独测试强制颜色模式。深色模式不只是反转颜色：还要验证对比度、焦点环、图片、阴影、表单控件，以及 `color-scheme` 影响到的浏览器界面。
