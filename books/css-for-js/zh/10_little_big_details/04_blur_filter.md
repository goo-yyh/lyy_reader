# 模糊滤镜

`blur()` 会对元素的渲染结果应用高斯模糊。参数长度控制标准差：`blur(0)` 保持原样，数值越大，模糊扩散得越远。

## 裁切柔化边缘

模糊后的像素可能超出元素原本的边框盒。如果边缘必须保持清晰，应把效果放进会裁切溢出的包装元素中：

```html
<div class="preview-frame">
  <div class="preview-art" aria-hidden="true"></div>
</div>

<style>
  .preview-frame {
    inline-size: 16rem;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: 0.75rem;
  }

  .preview-art {
    inline-size: 100%;
    block-size: 100%;
    background:
      radial-gradient(circle at 25% 30%, gold 0 8%, transparent 9%),
      linear-gradient(135deg, deeppink, royalblue);
    filter: blur(0.35rem);
    transform: scale(1.04);
  }
</style>
```

轻微放大图稿，可以防止包装元素边缘因为模糊而露出透明细缝。

## 模糊不等于隐藏

模糊只改变视觉呈现。文字、图片、链接或答案仍存在于 DOM 和无障碍树中。不要用 CSS 模糊来保护私密信息，也不要用它表示尚未向用户提供的内容。

对于展开内容或问答答案，应通过 HTML 和 JavaScript 控制真实状态。`hidden` 属性会让尚未揭示的内容同时离开渲染结果与无障碍树：

```html
<button type="button" aria-controls="answer" aria-expanded="false">
  Reveal answer
</button>
<p id="answer" hidden>Paris</p>

<script>
  const button = document.querySelector('[aria-controls="answer"]');
  const answer = document.querySelector('#answer');

  button.addEventListener('click', () => {
    const willShow = answer.hidden;
    answer.hidden = !willShow;
    button.setAttribute('aria-expanded', String(willShow));
  });
</script>
```

## 创建模糊光晕

在不透明形状后方放置一个模糊副本，可以形成柔和光晕。应把副本标记为装饰，并让它离开交互层：

```html
<div class="orb">
  <div class="orb__glow" aria-hidden="true"></div>
  <div class="orb__face" aria-label="Decorative gradient orb"></div>
</div>

<style>
  .orb {
    position: relative;
    isolation: isolate;
    inline-size: 12rem;
    aspect-ratio: 1;
  }

  .orb__glow,
  .orb__face {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, deeppink, coral, gold);
  }

  .orb__glow {
    z-index: -1;
    filter: blur(1.5rem);
    opacity: 0.65;
    transform: scale(1.12);
  }
</style>
```

大面积动态模糊的成本很高。应限制作用区域，并优先动画光晕的 `opacity` 或 `transform`，而不是模糊半径。
