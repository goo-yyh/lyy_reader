# 焦点可见

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.01-focus-visible

在任何特定时刻,页面上完全有一个要素将被视为“主动的”。 我们将此视为重点要素。

焦点在要素之间可以移动的有多种方式,包括:

1. 将“ Tab” 键输入下一个互动要素
2. 点击交互元素可将其聚焦

浏览器有内置的方法让用户知道哪个元素被聚焦. 我于2023年1月在 macOS Chrome 上写道:

焦点指标在浏览器和操作系统之间各不相同,多年来变化很大. 常被表现为蓝色的光芒,或黑色的轮廓.

**These indicators are important**如果没有他们,没有指针设备的导航人员将无法知道哪个元素被选中,或者他们在页面上的位置!

但这些视觉轮廓对设计师来说也有点像宠物尿尿. “这些蓝色的戒指与我们精密的美学相冲突!” “把他们赶走!”

为了帮助解决这个问题,增加了一个新的伪类: `:focus-visible`。这个伪类与 `:focus`,但仅在元素被聚焦时才匹配 *and* 用户正在使用非指针输入设备(如键盘,划桨,吸管和插管开关,.).

想法是开发者可以消除默认的焦点样式,并将其重新添加到 `:focus-visible`,这样他们就不会被显示给人们使用鼠标,跟踪板或触摸屏.

但一两年前,浏览器开始更新其用户代理样式表. 这些天 **focus indicators are applied to `:focus-visible` instead of `:focus`:**

```css
/* This is what browsers do nowadays: */
button:focus-visible {
  outline: 5px auto -webkit-focus-ring-color;
}
```

换句话说 那些烦人的蓝色戒指 *already removed* 给使用指针设备的人! 我们不需要做任何开发者。

使用这些互动元素进行实验,让自己看到:

```html
<section>
  <a href="">Link One</a>
  <a href="">Link Two</a>
  <a href="">Link Three</a>
  <br />
  <button>Button One</button>
  <button>Button Two</button>
  <br />
  <input /> <input />
</section>
```

(如果你使用萨法里,你需要等待) `Option` 来选择链接和按钮。 )

在我对Windows和macOS上所有主要浏览器的测试中,焦点环在点击链接和按钮时不再出现. 他们 *do* 仍然显示在文本输入上, 但这似乎是一件好事; 您需要知道在打字时哪些元素是焦点 !

由于现代的网络 **there is no longer any reason to remove focus outlines!**下列代码应当 *not exist* 在您的代码库中,除非您正在替换默认的焦点指示器, 换成一个更连续的。

```css
button {
  outline: none;
}
```

> 跟踪重点
>
> 您可以跟踪哪个元素被聚焦于 JavaScript 与 `document.activeElement`.
>
> Chrome devtools允许您设置"活表达式". 此表达方式将每秒接受多次民意测验,结果在控制台中显示:
>
> 这可用于在互动过程中(如打开/关闭模式)测试重点。
>
> [Learn more about live expressions](https://developer.chrome.com/docs/devtools/console/live-expressions/) 在Chrome文档。
