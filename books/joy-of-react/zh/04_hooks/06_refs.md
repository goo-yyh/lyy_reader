# 参考文献

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/04-refs

因此,通常作为网络开发者,我们用一套标准软件构建用户界面。 DOM 原始语:divs,按钮,形式等.

但网络上也有完全不同的绘制UI的方法: *HTML Canvas*.

如果你不熟悉的话, HTML Canvas提供一种“微软绘画”风格的能力,通过绘画形状来创造图形。 我在博客上用它来创造这个有趣的小“磁剃须”效果:

为了配合 HTML 帆布,我们从制造 `<canvas>` 标记,然后使用 JavaScript可能是这样的:

```js
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

// Draw a 200 × 100 pink rectangle:
ctx.fillRect(0, 0, 200, 100);
```

`ctx` 是绘图表面。 我们可以选择在2D或3D中绘制(通过webgl).

**Here's the question:** 我们如何与这一要素合作? React?

我们讨论一下:

视频摘要

- 当我们写的时候 JSX我们没有写 HTML我们创建 JS,以及 React 转过来 JS 变为真实 DOM.
- 距离通常是一件美妙的事情 因为这意味着 React 为我们管理一切难事 但有时,它会妨碍, 当我们真的需要 进入 DOM 节点。 使用
  
  <canvas>
  
  标记。
- 现在,我们
  
  能够
  
  使用情况
  
  文档.query 选择器
  
  来获取元素的参考,但这是一个坏做法 React我们不想“接触”周围 React抽象,我们想与它合作!
- React 为这类情况提供逃生舱:
  
  参考
  
  属性!

```jsx
<canvas
  width={200}
  height={200}
  ref={function (canvas) {
    console.log(canvas); // <canvas> DOM node
  }}
/>
```

- 无论何时 React 它将援引
  
  参考
  
  函数和提供基础 DOM 节点。
- 在手边的例子中,我用一组帆布命令画一个Pokéball. 如果我重写我的
  
  绘图
  
  函数将画布引用作为参数,我可以这样称呼函数:

```jsx
<canvas
  width={200}
  height={200}
  ref={function (canvas) {
    draw(canvas);
  }}
/>
```

- 这种方法行之有效,但这不是我想要的用户体验. 相反,我希望用户点击"Draw!"按钮触发动画.
- 为了在按钮内访问这个帆布参考器
  
  点击
  
  处理器,我需要用变数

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

- 这个有用
  
  没想到
  
  但它确实遇到一个小问题:
  
  参考
  
  函数将在
  
  每一次渲染
  
  意思是我们会不停地寻找这个 DOM 节点。
- 我们最好能完成这项工作一次,首先完成这项工作。 然后我们就可以把画布的参考材料 通过之后的每一个渲染。
- 我们可以用我们还没有遇到的钩子来做
  
  参考文献
  
  :

```jsx
function ArtGallery() {
  // 1. Create a “ref”, a box that holds a value.
  const canvasRef = React.useRef(); // { current: undefined }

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

- 当我们打电话
  
  React参考文献
  
  我们被赋予一个有
  
  当前
  
  属性。
- 如果我们把这个形状的物体传递到
  
  参考
  
  属性, React 将更改此对象, 设置
  
  当前
  
  等于画布引用。
- 这只有在组件首次产生时才运行,从而导致业绩的改善。
- 这是传统的合作方式 DOM 节点引用 React!

> 视频跳过 。

这是最后的沙盒 从视频:

```html
import React from 'react';

function ArtGallery() {
  // 1. Create a “ref”, a box that holds a value.
  const canvasRef = React.useRef(); // { current: undefined }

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

> 不只是因为 DOM 节点!
>
> 参考对象由 `useRef` 钩子应该被认为是一个盒子。 我们可以在这个盒子里储存我们想要的东西: DOM 节点,数字,数组,对象,函数等.
>
> 这么说, *primary* 参考文献的使用大小写要存储 DOM 节点。 我很少需要把其他东西 存放在裁判室里
