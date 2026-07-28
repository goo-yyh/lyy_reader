# 可变碎片

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/09-variable-fragments

最酷的东西之一 CSS 变量是,它们就像乐高块。 我们可以把它们当作碎片

举个例子:

我们可以结合多个变量形成一个单一属性值. 在这种情况下,最终结果就是宣布 `border: 4px dashed goldenrod`. **As long as the final product is valid, we're golden(rod).**

这样做是因为 CSS 对变量进行评估 *when they're used*,而不是当它们被定义。

进一步迈出了一步: CSS 变量为 *composable*:

那个 `--color-primary` 变量使用变量建立 `--pink-hue` 和 `--intense`这帮助我们保留我们的代码 DRY, 并有可能建立 丰富的结构 使它容易调整整个颜色主题!

## 练习

### 颜色主题

在下面的操场,我们有一个颜色主题集 CSS 变量,但有很多重复。

理想的情况是,我们只需提及每个"hue"值(例如. `245deg`) 一经.

```html
<style>
  :root {
    --color-gray-100: hsl(270deg 20% 95%);
    --color-gray-300: hsl(270deg 10% 75%);
    --color-gray-500: hsl(270deg 5% 50%);
    --color-gray-700: hsl(270deg 10% 30%);
    --color-gray-900: hsl(270deg 15% 15%);
  
    --color-primary: hsl(245deg 90% 50%);
    --color-primary-light: hsl(245deg 90% 70%);
    --color-primary-dark: hsl(245deg 90% 30%);
    --color-primary-alpha-300: hsl(245deg 90% 50% / 0.3);
    --color-primary-alpha-500: hsl(245deg 90% 50% / 0.5);
    --color-primary-alpha-700: hsl(245deg 90% 50% / 0.7);
  
    --color-secondary: hsl(350deg 95% 50%);
    --color-secondary-light: hsl(350deg 95% 70%);
    --color-secondary-dark: hsl(350deg 95% 30%);
    --color-secondary-alpha-300: hsl(350deg 95% 50% / 0.3);
    --color-secondary-alpha-500: hsl(350deg 95% 50% / 0.5);
    --color-secondary-alpha-700: hsl(350deg 95% 50% / 0.7);
  }
</style>

<main>
<div class="row">
  <div class="demo-box bg-gray-100"></div>
  <div class="demo-box bg-gray-300"></div>
  <div class="demo-box bg-gray-500"></div>
  <div class="demo-box bg-gray-700"></div>
  <div class="demo-box bg-gray-900"></div>
</div>
<div class="row">
  <div class="row">
    <div class="demo-box bg-primary-light"></div>
    <div class="demo-box bg-primary"></div>
    <div class="demo-box bg-primary-dark"></div>
  </div>
  <div class="row with-bg">
    <div class="demo-box bg-primary"></div>
    <div class="demo-box bg-primary-alpha-700"></div>
    <div class="demo-box bg-primary-alpha-500"></div>
    <div class="demo-box bg-primary-alpha-300"></div>
  </div>
</div>
<div class="row">
  <div class="row">
    <div class="demo-box bg-secondary-light"></div>
    <div class="demo-box bg-secondary"></div>
    <div class="demo-box bg-secondary-dark"></div>
  </div>
  <div class="row with-bg">
    <div class="demo-box bg-secondary"></div>
    <div class="demo-box bg-secondary-alpha-700"></div>
    <div class="demo-box bg-secondary-alpha-500"></div>
    <div class="demo-box bg-secondary-alpha-300"></div>
  </div>
</div>
</main>
```

> 颜色阴影
>
> 在这个例子中,我对不同颜色的阴影使用一个编号方案. 这是一个比较常见的公约:颜色来自 `100` 改为: `900`,与 `100` 是最轻的, `900` 成为最黑暗的
>
> 我喜欢这个编号计划,因为它给我们很大的扩展空间。 在上述例子中,我只用3吨来换红/蓝,但随着我的需求,我可以很容易地添加更多的阴影. 在这个课程平台上,我拥有(和使用)11种不同的灰色.

**Solution:**

> 视频跳过 。

### 黑暗模式

让我们使用 CSS 用于创建此 UI 的暗模式变量 !

你可以用这个 `prefers-color-scheme` 媒体查询以创建一套替代颜色。 您的颜色应该使用同样的值来表示“ 色调” 和“ 饱和度 ” , 但应该改变“ 光度” 值, 使之适合阴暗模式 。

要测试这个,你可以使用 [color mode emulation](https://devtoolstips.org/tips/en/emulate-color-schemes/) 在浏览器devtools中在光/暗模式之间切换。 你的操作系统设置可能不正确 因为我的游乐场使用iframes和iframes 这样的东西会很奇怪。

```html
<style>
  body {
    background: hsl(250deg 10% 90%);
    color: hsl(250deg 20% 20%);
  }

  a {
    color: hsl(250deg 100% 50%);
    text-decoration: none;
  }
</style>

<main>
  <h1>Artificial Plants</h1>
  <p>Artificial plants and flowers bring the vibrance of plants without the work. Shop many varieties and types:</p>
  <nav>
    <ul>
      <li>
        <a href="/large">Large plants</a>
      </li>
      <li>
        <a href="/bouq">Bouquets</a>
      </li>
      <li>
        <a href="/vines">Vines</a>
      </li>
    </ul>
  </nav>
</main>
```

**Solution:**

> 视频跳过 。

(我在影片中切换系统首选项中的主题,
