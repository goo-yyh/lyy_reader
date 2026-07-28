# 滚动抓取

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.02-scroll-snapping

假设我们正在执行一个移动设计 围绕着用拇指擦肩的想法:

我们从创建容器元素开始 `overflow: auto`,并用全宽元素填充:

这很有效,但很松散 以标准动力卷轴方式,我们飞遍各地:

我们要执行 *scroll snapping*,这样,当用户停止滚动时,滚动会自动移动,从而使最近的元素安装到屏幕上。

幸运的是,这些天,我们可以做到这一点 在几行 CSS!

> 浏览器支持
>
> CSS 滚动抓取是 [surprisingly well-supported](https://caniuse.com/css-snappoints) ——它存在于所有现代浏览器中,甚至部分支持在IE!
>
> 类似 CSS Grid, Internet Explorer 执行一个较旧版本的卷轴剪辑光谱. 我们不会用这个教训来掩盖旧事 在多数情况下,卷轴画是一种渐进式的增强,而不是我们 *need* 普遍支持。

## 执行情况

有两个主要卷轴随机特性:

- 滚动-snap 类型
  
  ——这控制了卷轴快照的方向和精度.
- 滚动调整
  
  这控制着我们想要抓的那部分孩子

以下是这些属性如何被使用:

```html
<style>
  .wrapper {
    scroll-snap-type: x mandatory;
  }
  .box {
    scroll-snap-align: start;
  }
</style>
<div class="wrapper">
  <div class="box one">
    First Box
  </div>
  <div class="box two">
    Second Box
  </div>
  <div class="box three">
    Third Box
  </div>
  <div class="box four">
    Fourth Box
  </div>
</div>
```

> 不为你工作?
>
> 如果你没有在这个游乐场经历卷轴扫荡, 它很可能是游乐场的iframe干扰它!
>
> 您可能需要在“ result” 面板内单击, 以突出内部文档的焦点 。
>
> 如果还不行,你可以试试看 [in a real document](https://2kvzj2.csb.app/),在iframe之外。

`scroll-snap-type` 我们控制着我们想要的轴线 我们还需要给它一个"精确",要么 `mandatory` 或 `proximity`.

`mandatory` 表示元素会 *always* 不管怎样,都别闹了 如果元素被滚动了49%,它会回转到开始. 如果51%,它会跳到下一个:

`proximity` 更微妙,它只会在用户接近坐标点时触发断点:

"近"到底是什么意思,在这种情况下? 特定的heuristics由浏览器控制. 我们无法控制门槛所在

第二个财产是 `scroll-snap-align`这块地盘让我们为孩子们定下起点 在这种情况下,我们选择 `start`,因为我们想要元素的左边缘 响到容器的左边缘。

在其他情况下,我们不妨以要素为中心。 当我们想要看到两侧的兄弟元素的“审查”时,

```html
<style>
  .wrapper {
    scroll-snap-type: x mandatory;
    padding: 32px;
  }
  .box {
    margin-left: 16px;
    margin-right: 16px;
    min-width: calc(100% - 32px);
    scroll-snap-align: center;
  }
</style>
<div class="wrapper">
  <div class="box one">
    First Box
  </div>
  <div class="box two">
    Second Box
  </div>
  <div class="box three">
    Third Box
  </div>
  <div class="box four">
    Fourth Box
  </div>
</div>
```

在操场上面,与 `scroll-snap-align: center`,每个元素在中间有一个锚, 锚到母容器的中心:

比较一下 `scroll-snap-align: start`,当锚位于元素的左边缘时,扣到容器的左边缘:
