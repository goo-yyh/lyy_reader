# 字体栈

`font-family` 是一份按优先级排列的候选列表：

```css
.product-name {
  font-family: "Brand Sans", Inter, system-ui, sans-serif;
}
```

浏览器会针对每段文字匹配请求的字体族、字重、字形、字宽、语言和字符覆盖范围。如果第一个字体族不可用或缺少某个字形，就继续尝试后续候选。因此，同一个元素里可能同时出现来自多个字体的字形。

列表末尾应始终保留合适的通用字体族，例如 `serif`、`sans-serif` 或 `monospace`。即使所有命名字体都失败，通用族仍能让用户代理选择可用默认字体。

包含空格的字体名要加引号，通用关键字则不要加：

```css
.correct {
  font-family: "Noto Sans", "Segoe UI", sans-serif;
}
```

## 系统界面字体栈

对应用界面来说，平台 UI 字体是可靠起点：

```css
:root {
  --font-ui:
    system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif,
    "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
}

body {
  font-family: var(--font-ui);
}
```

`system-ui` 会请求操作系统的界面字体，较早的别名和命名字体用于补充覆盖。结果会刻意保持平台原生感，而不是逐像素一致：

| Windows | macOS |
| --- | --- |
| ![Windows 中的系统字体栈](../../images/07_typography_and_media_07_01_pokemon_windows.png) | ![macOS 中的系统字体栈](../../images/07_typography_and_media_07_02_pokemon_macos.png) |

代码字体可以这样设置：

```css
:root {
  --font-code:
    ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", Menlo,
    monospace;
}

code,
pre {
  font-family: var(--font-code);
}
```

## 语言覆盖

字体栈必须使用产品中的真实书写系统测试。拉丁品牌字体可能不包含中文字形，浏览器会悄悄混入回退字体：

```css
:lang(zh-CN) {
  font-family:
    "Brand Sans", "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei",
    system-ui, sans-serif;
}
```

回退字体的气质和度量最好与首选字体接近，但完整、易读的字形覆盖更重要。测试内容不能只有英文字母表，还应包括标点、数字、货币符号、重音字符、表情，以及粗体和斜体。

通用字体族本身也表达用途：

- `serif` 适合许多长文阅读设计；
- `sans-serif` 常用于界面；
- `monospace` 承诺字符前进宽度相等，适合代码；
- `system-ui` 跟随平台界面约定；
- `ui-serif`、`ui-sans-serif` 和 `ui-monospace` 会在可用时请求平台 UI 变体。

这些都是类别，不是保证不变的字体。具体结果会随浏览器、操作系统、语言和用户设置变化。

## 回退也是设计的一部分

以下情况都可能出现回退文字：

- Web 字体尚未加载完成；
- 字体请求失败或被阻止；
- 字体面不包含请求的字重或字符；
- 用户覆盖了页面字体；
- 隐私、节省流量或内容安全策略阻止加载。

等待首选字体时不要隐藏文字。应选择宽度和垂直度量接近的回退字体，使换行和布局尽量稳定。之后可以用字体度量覆盖进一步微调，但字体栈首先要在没有这些覆盖时也合理。

## 可复用令牌

把有明确用途的字体栈集中定义，再按角色分配：

```css
:root {
  --font-body: Georgia, "Times New Roman", serif;
  --font-ui:
    system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-code:
    ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace;
}

body {
  font-family: var(--font-body);
}

button,
input,
select,
textarea {
  font: inherit;
}

.toolbar {
  font-family: var(--font-ui);
}
```

不同浏览器默认样式下，表单控件不一定总会继承周围字体，因此显式写 `font: inherit` 能让它们与组件一致。

完整匹配算法定义在 [CSS Fonts](https://www.w3.org/TR/css-fonts-4/) 中。实际开发时，应在开发者工具里检查真实渲染字体，并至少在产品支持的每个平台上测试一台设备。
