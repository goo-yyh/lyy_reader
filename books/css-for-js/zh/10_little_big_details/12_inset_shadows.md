# 内阴影

在 `box-shadow` 中加入 `inset` 关键字，阴影就会绘制在边框盒内部。它可以表现凹陷表面、强化按下状态，或增加内侧高光。

```css
.well {
  box-shadow:
    inset 0 2px 4px hsl(220deg 30% 15% / 0.25);
}
```

其余参数仍与外阴影保持相同顺序。正的纵向偏移会把较深区域放在内侧上缘，使表面看起来像是向远离观察者的方向凹下。

## 构造凹陷边框

要让凹陷边框更可信，可以在包装元素上放置内阴影，同时给抬起的子元素添加方向一致的外阴影：

```html
<div class="frame">
  <article class="tile">
    <h2>Inset frame</h2>
    <p>The inner and outer shadows share the same light direction.</p>
  </article>
</div>

<style>
  .frame {
    padding: 0.75rem;
    overflow: hidden;
    border-radius: 1rem;
    background: hsl(220deg 20% 88%);
    box-shadow:
      inset 0 3px 7px hsl(220deg 30% 15% / 0.28);
  }

  .tile {
    padding: 1.25rem;
    border-radius: 0.5rem;
    background: white;
    box-shadow:
      0 3px 7px hsl(220deg 30% 15% / 0.28);
  }
</style>
```

两个阴影使用相同的偏移、模糊半径和颜色。一个加深凹槽，另一个抬起子元素，使两者之间的空隙呈现为深度，而不只是普通内边距。

## 有意识地管理溢出

子元素的外阴影可能越过包装元素，破坏凹陷错觉：

![子元素阴影溢出包装元素的凹陷边框](../../images/10_little_big_details_12_01_the_moat_example_with_a_larger_shadow_and_no_overflow_management.png)

裁切包装元素后，阴影会被限制在圆角边框内部：

![子元素阴影被裁切在包装元素内部的凹陷边框](../../images/10_little_big_details_12_02_the_moat_example_with_overflow_hidden.png)

`overflow: hidden` 也会裁切后代内容，包括焦点轮廓和弹出层。使用前要确认包装元素中没有需要把可见焦点指示延伸到外部的交互子元素。如果设计允许，增加内边距或缩小阴影可以完全避免裁切。

内阴影只是一种视觉效果。不能把它作为按钮按下或选中状态的唯一提示；还应保留真实语义状态，以及文字、图标或边框等非阴影线索。
