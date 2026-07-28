# 三维变换

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/13-3d-transforms

到目前为止,我们主要在两个维度思考: 我们一直把东西从左到右和从上到下移动.

CSS 一个惊人的3D引擎, 我们可以利用它来做各种花样。

例如,我们如何在三维空间中旋转一个元素:

变换 :

旋转X

(

0

(dg) ;

角度

轴

页:1

区域

页:1

让我们来探索这个三维环境是如何运作的.

## Isometric vs. 视角

记得“Waldo在哪里? ”这个谜题游戏吗? 在那里,你必须找到一个红色的惊悚追寻者,去寻找世界上最混乱的环境。

![A standard “Where's Waldo puzzle, lots of chaos and people”](../../images/09_animations_14_01_a_standard_where_s_waldo_puzzle_lots_of_chaos_and_people.jpg)

![](../../images/09_animations_14_02_wheres_waldo_solution.jpg)

这些谜题有些奇怪:没有视角。

在现实生活中,更远处的东西在我们看来显得较小. 智能手机从我们脸上握了几英寸 会比整个房间的电视大

如果“Waldo在哪里?”这个谜题是一张照片,那么顶部附近的人应该比底部的人小得多。 但是,它们都被吸引到了相同的尺度.

这叫做 **isometric projection**. 艺术家利用这个来达到一定的效果. 另一个例子是流行像素艺术家 [Eboy](https://www.eboy.com/):

![Isometric drawing of a city](../../images/09_animations_14_03_isometric_drawing_of_a_city.png)

相比之下, **perspective projection** 模仿事物在现实生活中的出现 事物消失在遥远的地方

![Perspective drawing of a rural road with trees](../../images/09_animations_14_04_perspective_drawing_of_a_rural_road_with_trees.jpg)

来源

默认情况下, 三维引擎在 CSS 假设我们要使用 **isometric projection**无论距离多远,一切都是一样的 我们可以切换到透视投影 `perspective` CSS 属性 :

启用视图

真实

虚假

当我们切换到 *perspective projection*突然出现"3D" 当一个元素离开用户时,它会变小. 当它沿着X轴或Y轴旋转时,我们可以分辨出哪个边缘更接近我们,哪个边缘更远.

为了切换到 *perspective projection*我们还需要通过一个长度值:

```css
perspective: 250px;
```

我们传递的价值 `perspective` 可以认为是衡量用户与屏幕的距离。

如果用户是 *right next* 到屏幕时,位置将出现小的改变 **huge**想象一下,旋转的牌 距离你的脸只有几英寸。

但是,如果用户离得更远,那么同样的运动会显得更小,更微妙.

我们可以选择一个 `perspective` 价值基于如何吸引注意力 我们希望我们的动画是:

视角 :

250

px;.

视角

> 像素吗?
>
> 用像素作为视角有点奇怪,不是吗? 用户离屏幕500像素到底是什么意思?
>
> 有趣的是,我们... CSS 确实有单位的英寸和厘米。 这是完全有效的 CSS:
>
> ```css
> .box-wrapper {
>   perspective: 20cm;
> }
> ```
>
> 问题在于浏览器实际上没有足够的信息可以让这值得信赖/准确. `1cm` 等同为 `38px`,在所有设备上,无论像素密度或屏幕大小。
>
> 虽然如此奇怪,像素是合适的选择. 实验值不同,直到你找到一个感觉正确的, 根据你要去的效果!

## 应用视角

应用视角有两种不同的方式。 第一个是和 `perspective` CSS 属性 :

```html
<style>
  .container {

  }
  .box {
    transform: rotateX(45deg);
  }
</style>

<div class="container">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

注意到 `perspective` 属性需要设置 **on the parent element**这有点像 `display: grid`我们准备好了 `perspective` 来控制如何 *children* 将介绍。

酷毙了 `perspective` 财产就是它 *groups the children into the same environment*。上面的3张牌,根据它们在盒子内的位置,每张牌都有些不同。

基本上,盒子在视野中的位置 将控制我们所看到的角度。 我们可以通过移动一个旋转的盒子来看到这一点——尝试在“result”面板中移动鼠标:

```html
import React from 'react';
import styled from 'styled-components';

function App() {
  const [x, y] = useMousePosition();

  return (
    <Wrapper
      style={{ perspective: '400px' }}
    >
      <Box
        style={{
          transform: `
            translate(${x}px, ${y}px)
            rotateX(30deg)
          `,
        }}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /*
    Prevent horizontal scrollbar when
    box is moved to edge of screen
  */
  overflow: hidden;
`;

const Box = styled.button`
  width: 50px;
  height: 50px;
  background: slateblue;
  border: none;
`;

/*
  React hook that dynamically sets the user's current
  cursor position.
*/
function useMousePosition() {
  const [position, setPosition] = React.useState([0, 0]);

  React.useEffect(() => {
     function handleMouseMove(ev) {
      setPosition([ev.clientX, ev.clientY]);
    }

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return position;
}

export default App;
```

(您也可以观看) [keyboard-friendly version](https://courses.joshwcomeau.com/playground/move-box-in-3d-keyboard) 这个演示! )

### 视角功能

除此以外, `perspective` 财产,还有 `perspective()` 转换函数 :

```css
.box {
  transform: perspective(250px) rotateX(45deg);
}
```

与 `perspective` 属性, `perspective()` 函数将给每个变形元素自己的小环境。

```html
<style>
  .box {
    transform: perspective(250px) rotateX(45deg);
  }
</style>

<div class="container">
  <div class="box"></div>
  <div class="box"></div>
  <div class="box"></div>
</div>
```

我倾向于使用 `perspective` 我一般希望我的兄弟姐妹们共享一个环境,以产生更现实的效果。
