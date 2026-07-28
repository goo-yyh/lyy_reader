# 练习

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/16-sticky-exercises

## 1. Sticky header

`position: sticky` 最常见的用例大概就是创建 sticky header！

和固定定位不同，我们甚至可以稍微做得精致一点——添加一点“缓冲”，让 header 不会立刻粘住：

```html
<style>
  header {
    height: 50px;
    background: slateblue;
    color: white;
    position: sticky;
    top: 0;
    opacity: 0.96;
  }
</style>

<header>
  <ul>
    <li>Home</li>
    <li>About</li>
    <li>Contact</li>
  </ul>
</header>

<main>
  <p>Hello world!</p>
</main>
```

**解决方案：**

> 视频已跳过。

（视频中的 CSS 结构略有不同；收到一些反馈说它令人困惑后，我重新整理了内容！）

## 2. 修复 bug

在下面的 playground 中，我期望粉色方块在滚动时粘到顶部边缘，但它没有生效！

你能找出原因吗？

```html
<header style="position: relative">
  <div class="sticky"></div>
</header>
<main>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
</main>
```

**解决方案：**

> 视频已跳过。

**注意：** 更好的解决方案可能是把 `position: sticky` 移到 header 上！让整个 header 粘住，而不是其中的粉色盒子。最佳方案取决于具体场景。

