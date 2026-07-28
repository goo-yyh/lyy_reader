# 定位意外的横向溢出

页面出现意料之外的横向滚动条，说明至少有一个盒子超出了文档滚动区域。隐藏 overflow 只是在处理症状，还可能让内容或焦点指示器变得无法触达。

常见原因包括：

- 固定宽度或 `min-width` 大于包含块；
- 页面存在经典垂直滚动条时使用 `100vw`；
- 图片、SVG、canvas、iframe 或其他替换元素没有响应式上限；
- URL、标识符、表格或代码块无法断行；
- Grid 轨道使用 `1fr`，而实际需要 `minmax(0, 1fr)`；
- Flex 或 Grid 项目仍保留自动最小尺寸；
- transform、负 margin、定位偏移、阴影或生成内容超出预期区域。

## 找到溢出的盒子

先在确切的宽度和缩放级别下复现问题，再用开发者工具检查文档滚动宽度并高亮可疑元素。下面的临时诊断规则能显示所有盒子边界：

```css
* {
  outline: 1px solid rgb(255 0 0 / 0.25);
}
```

如果文档很大，可以在控制台运行检查，再逐个查看报告的节点：

```js
const viewportRight = document.documentElement.clientWidth;

const offenders = [...document.querySelectorAll('*')].filter((element) => {
  const rect = element.getBoundingClientRect();
  return rect.left < 0 || rect.right > viewportRight;
});

console.table(
  offenders.map((element) => ({
    element,
    left: element.getBoundingClientRect().left,
    right: element.getBoundingClientRect().right,
  }))
);
```

transform 和刻意放在屏幕外的界面可能产生误报，因此要逐项检查，不能直接套用全局修复。

## 修复根因

常用的防御性默认值包括：

```css
img,
svg,
video,
canvas {
  max-inline-size: 100%;
  block-size: auto;
}

pre {
  max-inline-size: 100%;
  overflow-x: auto;
}

.grid {
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
}

.flex-child {
  min-inline-size: 0;
}

.user-content {
  overflow-wrap: anywhere;
}
```

应选择真正符合内容特性的规则。数据表或代码示例可能需要自己的横向滚动区域，普通正文则应换行；图片要保留固有宽高比。也不要不加区分地对必须保持可复制性的标识符应用 `overflow-wrap: anywhere`。

修复盒子后，应在相邻宽度下增加回归用例，并覆盖较长的翻译文本、放大字号和有代表性的用户内容。真正的预防方式是测试曾经失效的约束，而不是压掉页面滚动条。
