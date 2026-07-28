# 字体加载体验

Web 字体通常晚于 HTML 与 CSS 到达。页面必须明确处理从首次请求字体面，到该字体面真正可用之间的时间。

常见的两种可见现象是：

- **FOIT**：字体处于阻塞阶段时，文字暂时不可见；
- **FOUT**：先显示回退文字，之后再替换为 Web 字体。

相比隐藏有意义的文字，快速显示可见回退通常更安全。

## 字体显示时间线

每个字体面都会经历三个概念阶段：

1. **阻塞阶段**——等待期间可能使用不可见回退。
2. **交换阶段**——显示可见回退，字体到达后可以替换。
3. **失败阶段**——本次页面浏览继续保留回退。

`font-display` 会为这些阶段选择策略：

| 值 | 初始行为 | 后续交换 | 常见用途 |
| --- | --- | --- | --- |
| `auto` | 用户代理策略 | 用户代理策略 | 接受浏览器默认值 |
| `block` | 较长的不可见阶段 | 无限期 | 少量文字必须使用准确字体面的罕见情况 |
| `swap` | 几乎立即显示回退 | 无限期 | 字体准备好后应替换回退的重要内容 |
| `fallback` | 很短的不可见阶段 | 较短机会窗口 | 避免很晚才发生变化的折中方案 |
| `optional` | 很短的不可见阶段 | 通常不再替换 | 可以跳过的装饰增强 |

具体时长由用户代理决定；规范中的建议并不是秒表保证。浏览器也可以根据网络连接或用户偏好调整策略。

```css
@font-face {
  font-family: "Interface Sans";
  src: url("/fonts/interface-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
```

应极少使用 `block`。导航标签、表单说明和文章内容都不应因为字体而消失。图标字体也不是充分理由；SVG 图标可以避免回退阶段暴露无关字母。

如果同一次页面浏览中的一致性，比首次访问一定用上字体更重要，可以选择 `optional`。浏览器可能继续获取并缓存文件，但不必把该字体面换入当前页面。

规范模型见 [CSS Fonts](https://www.w3.org/TR/css-fonts-4/#font-display-desc)。

## 用相近回退减少移动

当回退字体与 Web 字体的字形宽度或垂直度量不同，交换过程会很突兀。按钮可能移动，行断点可能改变，内容也可能被推到首屏之外。

先选择最接近且实用的已安装字体。如果测量显示存在明显布局偏移，再用经过测量的度量覆盖定义一个命名回退字体面：

```css
@font-face {
  font-family: "Interface Fallback";
  src: local("Arial");
  size-adjust: 101.5%;
  ascent-override: 92%;
  descent-override: 24%;
  line-gap-override: 0%;
}

body {
  font-family: "Interface Sans", "Interface Fallback", sans-serif;
}
```

这些描述符各有作用：

- `size-adjust` 缩放字形轮廓与度量；
- `ascent-override` 改变基线上方空间；
- `descent-override` 改变基线下方空间；
- `line-gap-override` 替换字体的行间隙度量。

上面的数字仅用于说明，并不通用。应根据准确的 Web 字体和回退字体版本推导数值，再测试多种字符串、书写系统、字重与字号。只针对一个标题调好的匹配，可能会让正文更差。

度量覆盖可以减少布局移动，但不会让回退字体在视觉上完全相同。仍应保留无单位 `line-height`，并让组件为两种字体都预留足够空间。

## 避免同一家族不一致

当常规、粗体和斜体是不同文件时，可能有一个字体面及时到达，而另一个错过 `fallback` 的交换窗口。页面会暂时或永久混用不同字体族。

可以这样降低风险：

- 只请求首屏确实使用的字体面；
- 让相关文件具有接近的优化和缓存条件；
- 如果晚替换优于混用字体族，就使用 `swap`；
- 当总传输成本更合适时使用一个可变字体；
- 不要把合成粗体或斜体当成意外回退方案。

## 测试加载体验

应测试空缓存，而不是只看已经预热的开发会话：

1. 限制网络速度并禁用缓存；
2. 记录首次绘制和字体响应时间；
3. 观察文字是不可见、发生交换，还是始终不变；
4. 测量标题、导航和控件周围的布局偏移；
5. 阻止字体请求，确认整页仍然可用；
6. 增大文字并换成翻译内容后重复测试。

只有当某项操作确实依赖字体度量时才等待字体，例如可复现的视觉截图：

```js
await document.fonts.ready;
```

不要让整个应用都阻塞在这个 Promise 后面。字体加载期间，内容应使用回退字体正常渲染。

## 一套实用策略

很多产品可以从下面的策略开始：

```css
/* Important brand/body face: visible fallback, then replace. */
@font-face {
  font-family: "Product Sans";
  src: url("/fonts/product-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}

/* Decorative display face: skip if it is not immediately available. */
@font-face {
  font-family: "Display Flourish";
  src: url("/fonts/display-flourish.woff2") format("woff2");
  font-weight: 400;
  font-display: optional;
}
```

正确选择取决于内容优先级：

- 文字不可见会造成多大损害？
- 很晚发生视觉变化会造成多大损害？
- 这个字体面是语义必需，还是只用于品牌识别？
- 系统字体能否提供良好的首次渲染？

目标应是易读的首次绘制和稳定页面，而不是不惜代价让首选字体出现。
