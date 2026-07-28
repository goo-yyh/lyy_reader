# Refs

大多数 React 界面都可以通过声明式数据流完成：根据 props 与 state 返回元素，让 React 更新 DOM。不过，聚焦输入框、控制媒体、读取尺寸或使用 Canvas 等命令式浏览器 API 时，我们确实需要拿到真实 DOM 节点。

## 从 Canvas 开始

HTML Canvas 通过 JavaScript 命令绘制图形。脱离 React 时，代码可能先查询元素，再取得二维绘图上下文：

```js
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

// Draw a 200 × 100 pink rectangle:
ctx.fillRect(0, 0, 200, 100);
```

`ctx` 是绘图表面。选择 `'2d'` 会得到二维上下文；WebGL 则用于三维或 GPU 图形。

在 React 中，不建议用全局 `document.querySelector` 猜测某个组件对应的节点。页面可能同时存在多个 Canvas，组件也可能挂载、更新或卸载。React 的 `ref` 属性提供了与组件生命周期一致的节点引用。

callback ref 接收底层 DOM 节点：

```jsx
<canvas
  width={200}
  height={200}
  ref={function (canvas) {
    console.log(canvas); // <canvas> DOM node
  }}
/>
```

节点提交到 DOM 后，React 会调用这个函数并传入节点。ref 分离时，旧回调还会收到 `null`；因此实际回调需要在使用节点前处理空值。

如果绘图函数接收 Canvas 参数，可以在节点连接后调用它：

```jsx
<canvas
  width={200}
  height={200}
  ref={function (canvas) {
    if (canvas) {
      draw(canvas);
    }
  }}
/>
```

条件判断会在 ref 分离、参数变为 `null` 时跳过绘图。更常见的需求是由用户点击按钮后开始绘制，这要求事件处理函数也能访问节点。

## 为什么普通局部变量不理想

下面的写法让 callback ref 把节点赋给局部变量，再由点击处理函数读取：

```jsx
function ArtGallery() {
  let canvas;

  return (
    <main>
      <div className="canvas-wrapper">
        <canvas
          ref={function (ref) {
            canvas = ref;
          }}
          width={200}
          height={200}
        />
      </div>
      <button
        onClick={() => {
          draw(canvas);
        }}
      >
        Draw!
      </button>
    </main>
  );
}

function draw(canvas) {
  // Code omitted
}
```

它在这个简单场景中可能工作，但每次渲染都会创建新的局部变量和新的内联 ref 回调。由于回调身份改变，React 会分离旧 ref，再连接新 ref，即使实际 DOM 节点没有变化。局部变量也不是 React 为跨渲染持久数据提供的正式容器。

## 使用 `useRef`

`useRef` 返回一个稳定对象。组件实例存在期间，这个对象保持同一引用，其可变值存放在 `current` 属性中：

```jsx
function ArtGallery() {
  // 1. Create a “ref”, a box that holds a value.
  const canvasRef = React.useRef(null); // { current: null }

  return (
    <main>
      <div className="canvas-wrapper">
        <canvas
          // 2. Capture a reference to the <canvas> tag,
          // and put it in the “canvasRef” box.
          //
          // { current: <canvas> }
          ref={canvasRef}
          width={200}
          height={200}
        />
      </div>
      <button
        onClick={() => {
          // 3. Pluck the <canvas> tag from the box,
          // and pass it onto our `draw` function.
          draw(canvasRef.current);
        }}
      >
        Draw!
      </button>
    </main>
  );
}
```

生命周期如下：

1. 渲染期间，初始 `canvasRef.current` 是 `null`。
2. React 把 `<canvas>` 提交到 DOM 后，将节点写入 `canvasRef.current`。
3. 目标节点变化时，React 更新 `current`。
4. 节点移除时，React 把 `current` 恢复为 `null`。

因此，事件处理函数可以在用户交互时读取当前节点。ref 是逃生舱口，不应在渲染期间依赖可变的 `current` 来决定 JSX；需要影响界面的数据仍应放进 state。修改 `current` 本身也不会触发重新渲染。

## 完整绘图示例

下面的按钮会通过 Canvas API 清空画布并绘制一个精灵球：

```jsx
import React from 'react';

function ArtGallery() {
  // 1. Create a “ref”, a box that holds a value.
  const canvasRef = React.useRef(null); // { current: null }

  return (
    <main>
      <div className="canvas-wrapper">
        <canvas
          // 2. Capture a reference to the <canvas> tag,
          // and put it in the “canvasRef” box.
          //
          // { current: <canvas> }
          ref={canvasRef}
          width={200}
          height={200}
        />
      </div>

      <button
        onClick={() => {
          // 3. Pluck the <canvas> tag from the box,
          // and pass it onto our `draw` function.
          draw(canvasRef.current);
        }}
      >
        Draw!
      </button>
    </main>
  );
}

function draw(canvas) {
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 200, 200);

  ctx.beginPath();
  ctx.rect(30, 90, 140, 20);
  ctx.fillStyle = 'black';
  ctx.fill();
  ctx.closePath();

  ctx.beginPath();
  ctx.arc(100, 97, 75, 1 * Math.PI, 2 * Math.PI);
  ctx.fillStyle = 'tomato';
  ctx.fill();
  ctx.closePath();

  ctx.beginPath();
  ctx.arc(100, 103, 75, 0, 1 * Math.PI);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.closePath();

  ctx.beginPath();
  ctx.arc(100, 100, 25, 0, 2 * Math.PI);
  ctx.fillStyle = 'black';
  ctx.fill();
  ctx.closePath();
  ctx.beginPath();
  ctx.arc(100, 100, 19, 0, 2 * Math.PI);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.closePath();
}

export default ArtGallery;
```

> ref 不只用于 DOM
>
> `useRef` 创建的是一个可跨渲染保留的可变容器，因此也能保存定时器 ID、外部库实例或不参与渲染的最新值。
>
> 判断标准是：如果值改变后界面需要更新，应使用 state；如果值只供命令式代码读取，并且改变时不需要渲染，ref 才可能合适。DOM 节点仍是 ref 最常见的用途。
