# 方向和对齐

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/02-cardinality

> 视频跳过 。

看这里 CSS 这段影片:

```css
.wrapper {
  display: flex;
  flex-direction: row; /* row, column */
  justify-content: flex-start; /* flex-end, space-between… */
  align-items: stretch; /* flex-end, baseline… */
}
```

视频使用互动演示单元来探索不同的属性组合. 你可以在这里玩它:

哈罗

改为:

联合国

世界

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向:行

显示轴标签

参数内容: 弹性启动

参数内容: 弹性结束

参数内容: 中

参数内容: 间距

参数内容: 绕行

参数内容:空间均匀

参数内容: 弹性启动

对齐项目:长度

对齐项目:灵活启动

对齐项目:弹性终端

对齐项目: 中

对齐项目:基准

对齐项目:长度

## 练习

### 对话框动作

更新此对话框, 让按钮在对话框的任意一端间距 :

![](../../images/05_flexbox_02_01_04_02_solution_a.png)

```html
<style>
  /* TODO */
</style>

<div class="wrapper">
  <div class="body">
    <h2>Are you sure?</h2>
    <p>This action cannot be undone.</p>
  </div>
  <footer class="actions">
    <button class="btn secondary">
      Cancel
    </button>
    <button class="btn primary">
      OK
    </button>
  </footer>
</div>
```

**Solution:**

> 视频跳过 。

### 居中

更新这个游乐场,让我们的金色大理石坐在景点的中心:

![](../../images/05_flexbox_02_02_04_02_solution_b.png)

```html
<style>
  /* TODO */
</style>

<div class="marble"></div>
```

**Solution:**

> 视频跳过 。

### 平空导航项目

让我们创造一个响应的导航! 移动时,物品应当垂直堆放. 当风景港超过300px时,物品应连续分散,间隔相等.

```html
<style>
  /* Mobile styles */
  ul {
    flex-direction: column;
    display: flex;
    align-items: center;
  }
  
  @media (min-width: 300px) {
    /* Desktop styles */
    ul {
      flex-direction: row;
      justify-content: space-evenly;
    }
  }
</style>

<nav>
  <ul>
    <li>
      <a href="">Home</a>
    </li>
    <li>
      <a href="">Browse</a>
    </li>
    <li>
      <a href="">Contact</a>
    </li>
  </ul>
</nav>
```

**Solution:**

> 视频跳过 。

视频的最终代码:

```html
<style>
  ul {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  a {
    display: block;
    padding: 8px;
  }

  @media (min-width: 300px) {
    ul {
      flex-direction: row;
      justify-content: space-evenly;
    }
  }
</style>
```
