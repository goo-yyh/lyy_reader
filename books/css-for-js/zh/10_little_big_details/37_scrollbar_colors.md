# 设置滚动条样式

滚动条会传达两类信息：当前区域可以滚动，而滑块则大致表示可见区域的位置和大小。自定义样式必须保留这两个信号。

主要组成部分是：

- **轨道（track）**，表示完整的可滚动范围。
- **滑块（thumb）**，沿轨道移动。

操作系统和浏览器可能使用占据布局空间的经典滚动条，也可能使用暂时覆盖在内容之上的覆盖式滚动条。宽度、可见性和交互方式还可能受输入硬件与用户设置影响。绝不能假定固定的滚动条厚度来定位内容。

## 先适配原生配色

如果应用支持浅色和深色主题，`color-scheme` 可能已经足够：

```css
:root {
  color-scheme: light dark;
}

[data-theme='light'] {
  color-scheme: light;
}

[data-theme='dark'] {
  color-scheme: dark;
}
```

这样用户代理就能为当前主题选择合适的原生控件，其中也包括滚动条。

## 标准滚动条属性

可以使用 `scrollbar-color` 进行克制、明确的颜色调整：

```css
.sidebar {
  overflow: auto;
  scrollbar-color:
    hsl(220deg 12% 55%)
    hsl(220deg 18% 16%);
}
```

第一个颜色用于滑块，第二个颜色用于轨道。滑块必须与轨道及周围内容保持清楚区分。

`scrollbar-width` 接受关键字值：

```css
.sidebar {
  scrollbar-width: thin;
}
```

只有在容器仍然容易用指针操作时才使用 `thin`。普通滚动区域应避免使用 `none`：隐藏滚动条会移除重要的可滚动提示，也可能让部分用户无法拖动滚动。

## 旧式伪元素

某些引擎提供非标准的 `::-webkit-scrollbar*` 伪元素。它们可以用于回退或更细的样式控制，但不能取代标准属性：

```css
@supports selector(::-webkit-scrollbar-thumb) {
  .sidebar::-webkit-scrollbar {
    inline-size: 0.75rem;
    block-size: 0.75rem;
  }

  .sidebar::-webkit-scrollbar-track {
    background: hsl(220deg 18% 16%);
  }

  .sidebar::-webkit-scrollbar-thumb {
    background: hsl(220deg 12% 55%);
    border: 0.2rem solid hsl(220deg 18% 16%);
    border-radius: 100vmax;
  }

  .sidebar::-webkit-scrollbar-thumb:hover {
    background: hsl(220deg 12% 68%);
  }
}
```

改变原生外观可能让滚动条变得陌生。形状应保持常规，视觉处理也应克制。把样式应用到目标滚动容器，不要无差别地修改页面中的每个滚动条。

## 无障碍与测试

- 滑块与轨道之间、轨道与相邻表面之间应保持足够对比度。
- 不要只靠颜色说明滑块可以交互。
- 保留实用的指针点击区域。
- 测试键盘滚动、滚轮、触摸和拖动滑块。
- 同时测试较短和很长的内容；后者会让滑块明显变小。
- 测试浅色、深色、强制颜色、覆盖式滚动条和经典滚动条模式。

在强制颜色模式中交还给系统：

```css
@media (forced-colors: active) {
  .sidebar {
    scrollbar-color: auto;
  }
}
```

移动端和覆盖式滚动条实现可能会忽略部分样式，或只在交互时显示。这并没有问题。滚动条定制应始终作为渐进增强；即使用户代理保留原生外观，内容也必须容易发现并可正常使用。
