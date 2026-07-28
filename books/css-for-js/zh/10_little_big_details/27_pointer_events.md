# 指针事件

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/07-pointer-events

当你在推特上发微博时,一个小小的祝酒通知会让大家知道它是成功的. 这也造成了无形的障碍:

如果我们挖掘代码,我们就会发现问题: 小蓝土司通知 存放在一个更大的容器里:

![annotated diagram of Twitter's 'tweet success' message](../../images/10_little_big_details_27_01_annotated_diagram_of_twitter_s_tweet_success_message.png)

现在,我们 *could* 通过将结构更新为不 *need* 一个大喇叭母容器。 使用固定定位和 [auto-margin trick](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/03-centering-trick),我们可以添加吐司元素 没有更大的隐形父母:

但如果我们不能呢? 如果我们 *needed* 一个家长,这样我们可以使用 CSS Grid 要设置浮动元素的复杂布局吗 ?

指点事件的魔力也由此而来.

> 浏览器支持
>
> `pointer-events` 已经 [magnificent browser support](https://caniuse.com/pointer-events) ——所有现代浏览器,外加IE11.

## 禁用指针事件

那个 `pointer-events` 属性允许我们设定元素为全息图:你可以看到它,但你不能触摸它.

试着点击这个按钮看看我的意思:

```html
<style>
  button {
    pointer-events: none;
  }
</style>

<button>
  Try clicking me!
</button>
```

我们仍然可以使用键盘聚焦按钮,我们仍然可以在一些浏览器中选择文本. 但我们不能引发点击事件 点击通过右侧。

这是真正疯狂的事情,虽然: **we can ‘undo’ pointer-events in descendants!**

我们可以设置一个父程序来忽略指针事件, 但然后恢复默认值( Q)`auto`给一个孩子。 孩子会支持点击/磁盘,但家长不会.

让我们利用这个令人愉快的行为 在我们的祝酒通知问题:

```html
<style>
  .toast-wrapper {
    pointer-events: none;
  }
  
  .toast {
    pointer-events: auto;
  }
</style>

<button class="random">
  Random button
</button>

<div class="toast-wrapper">
  <div class="toast">
    Your tweet was sent.
  </div>
</div>
```

那个 `.toast-wrapper` 将忽略点击,这样我们可以单击 `.random` 按钮后面。 但它的孩子, `.toast` 将乐于接受指针互动.

能够选择性忽略点击 *without* 为元素的后代锁定任何东西 是一个相当疯狂的超级力量。 这个把戏已经让我摆脱了一些干扰
