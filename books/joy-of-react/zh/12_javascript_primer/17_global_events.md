# 全球活动

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/14-global-events

内 React,我们可以通过传递属性来倾听特定元素上的事件:

```jsx
<form
  onSubmit={event => {
    // Do something on submit!
  }}
>
```

这是处理事件的最佳方式 DOM 要素 React 生产。

但如果我们想听一个 *global* 活动? 例如,窗口对象上的滚动事件? 为此,我们需要使用香草 JS 方法, `addEventListener`.

举个例子:

```js
function handleScroll(event) {
  console.info('Scroll position:', window.scrollY);
}

window.addEventListener('scroll', handleScroll);
```

`addEventListener` 需要两个参数:

1. 要听的事件,作为一个字符串。
2. 当事件发生时调用函数 。

有许多不同的事件我们可以听,包括:

- 滚动
- 调整大小
- 鼠标移动
  
  (和
  
  触摸移动
  
  (用于触摸事件)
- 键盘下
  
  和
  
  键盘

## 取消登记活动听众

当我们不再需要听到事件(例如当组件卸载时),我们可以使用 `removeEventListener`:

```js
function handleScroll(event) {
  console.info('Scroll position:', window.scrollY);
}

// Start listening:
window.addEventListener('scroll', handleScroll);

// Stop listening:
window.removeEventListener('scroll', handleScroll);
```

它的形状和 `addEventListener`.

**Note that we need to specify a reference to the same function.** 因此,我们不能使用匿名功能:

```js
window.addEventListener('scroll', function(event) {
  console.info('Scroll position:', window.scrollY);
});

window.removeEventListener('scroll', ???)
```

当使用"内置"的匿名或箭头功能时,当我们需要删除事件倾听器时,以后不能引用.
