# 文本选择颜色

选中的文字由高亮伪元素表示，而不是普通 DOM 盒子。可以使用 `::selection` 设置样式：

```css
::selection {
  color: hsl(230deg 45% 15%);
  background: hsl(52deg 100% 68%);
}
```

选择高亮只接受有限的一组属性。颜色、背景色和文字装饰相关属性适合使用；padding、margin 等布局属性不会创建更大的选择盒。

视觉处理应保持容易辨认。选择效果会为复制、编辑和拖动范围提供重要反馈，因此前景与背景必须具有清楚对比。

## 不同表面

同一组颜色可能适合浅色文章，却不适合深色代码示例。可以在原始元素上定义语义化自定义属性，再通过一条共享选择规则使用：

```html
<article class="paper">
  <p>Select this paragraph on a light surface.</p>

  <pre class="code-sample"><code>Select this code on a dark surface.</code></pre>
</article>
```

```css
:root {
  --selection-foreground: hsl(230deg 45% 15%);
  --selection-background: hsl(52deg 100% 68%);
}

.code-sample {
  --selection-foreground: white;
  --selection-background: hsl(270deg 75% 48%);

  color: hsl(210deg 20% 92%);
  background: hsl(225deg 24% 14%);
}

::selection {
  color: var(--selection-foreground);
  background: var(--selection-background);
  text-shadow: none;
}
```

自定义属性会从内容被选中的元素上解析。这样，嵌套区域可以修改 token，而不必为每个后代重复编写 `::selection` 规则。

不要用 `*::selection` 进行无差别重置。高亮伪元素有自己的继承模型，通配选择器可能阻断有用的高亮继承。裸 `::selection` 规则可以建立全局默认值，同时允许局部覆盖。

## 无障碍

自定义选择颜色只是可选装饰。如果设计无法确保改进，就应保留用户代理默认值。

- 测试选中普通文字、链接、代码和看似禁用的内容。
- 同时检查选中文字的前景/背景组合，以及高亮与周围表面的可见差异。
- 移除会降低高亮区域清晰度的文字阴影。
- 不要让选中文字透明或难以辨认。
- 验证浅色、深色、高对比度和强制颜色模式。

在强制颜色模式下使用系统高亮颜色：

```css
@media (forced-colors: active) {
  ::selection {
    color: HighlightText;
    background: Highlight;
  }
}
```

触摸设备和原生表单控件中的选择行为可能不同。应把该样式视为渐进增强：即使浏览器忽略自定义颜色，复制与文本选择也必须正常工作。
