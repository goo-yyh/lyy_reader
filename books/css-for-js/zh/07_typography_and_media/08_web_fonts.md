# Web 字体

Web 字体是由 CSS 选择并下载的字体面。它可以强化视觉识别，但也会增加网络工作，并产生首选字体暂时不可用的阶段。

发布字体前应完成以下检查：

- 确认许可证允许 Web 嵌入和计划中的子集化；
- 从字体厂商或可信构建流程获得面向 Web 的 WOFF2 文件；
- 明确产品真正需要的语言、字重和字形；
- 设计易读的回退字体栈。

不能假定购买桌面字体许可证之后，就可以从网站直接分发字体文件。

## 使用 `@font-face` 定义字体面

静态字体的每个字重与字形都是独立字体面：

```css
@font-face {
  font-family: "Atlas";
  src: url("/fonts/atlas-regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Atlas";
  src: url("/fonts/atlas-bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Atlas";
  src: url("/fonts/atlas-italic.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}

:root {
  font-family: "Atlas", system-ui, sans-serif;
}
```

字体族名称把这些面组合起来。`font-weight` 与 `font-style` 描述每个文件能满足哪种请求，并不会对文件执行变形。

```css
strong {
  font-weight: 700;
}

em {
  font-style: italic;
}
```

只有页面中的文字确实需要某个字体面时，浏览器才会下载它，而不是看到 `@font-face` 规则就无条件下载。如果页面从未请求粗体面，通常就不会获取粗体文件。

`@font-face` 里的 URL 相对于包含该规则的样式表解析。如果打包器会给资源文件加哈希，应按构建系统要求导入或放置文件，不能想当然地认为 `/fonts/` 会自动复制。

描述符与匹配行为定义在 [CSS Fonts](https://www.w3.org/TR/css-fonts-4/) 中。

## WOFF2 与交付

WOFF2 会为 Web 压缩字体数据，是现代浏览器的常规交付格式。获得许可的原始母版应保留在公共包之外；应通过可审计的资源步骤生成 WOFF2，或直接使用字体厂商提供的文件。

服务器应做到：

- 成功响应，并返回合适的字体 MIME 类型；
- 当字体位于另一个源时允许跨源访问；
- 对带内容哈希的文件使用长期、不可变缓存；
- 避免对已经压缩的 WOFF2 再做没有收益的压缩工作。

应在 Network 面板中确认最终 URL、状态、传输大小、缓存策略和发起方。CSS 规则即使语法正确，实际请求仍可能因为路由、CORS 或区分大小写的文件名而失败。

## 真实字体面与浏览器合成

如果请求粗体或斜体，而字体族缺少对应面，浏览器可能通过加粗或倾斜另一个字体面来合成。合成字形会扭曲间距和字母形状：

![真实粗体面](../../images/07_typography_and_media_08_01_screenshot_of_the_words_this_sentence_has_some_bold_words_with_true_bold_lettering.png)

![合成粗体面](../../images/07_typography_and_media_08_02_screenshot_of_the_words_this_sentence_has_some_bold_words_with_emulated_bold_lettering.png)

真实斜体与合成倾斜也有同样区别：

| 真实斜体 | 合成倾斜 |
| --- | --- |
| ![真实斜体面](../../images/07_typography_and_media_08_03_screenshot_of_the_words_this_sentence_has_some_italic_words_with_true_italic_lettering.png) | ![合成斜体面](../../images/07_typography_and_media_08_04_screenshot_of_the_words_this_sentence_has_some_italic_words_with_faux_italic_lettering.png) |

如果排版还原很重要，而且所需字体面都已提供，可以禁止合成：

```css
html {
  font-synthesis: none;
}
```

只有测试过文件缺失和字形缺失场景之后才应这样做。禁止合成不会凭空创建缺失字体面；浏览器会选择最接近的真实字体面或另一个字体族。

## 第三方托管与自托管

字体服务可以自动生成 CSS 并选择子集。自托管则能直接控制隐私、缓存、版本、响应头和网络源数量。两者都不会天然更快：

- 额外网络源可能增加连接建立成本；
- 未优化的自托管文件可能大得多；
- 服务端样式表会增加一次发现步骤；
- 应用构建可能错误地内联或预加载资源。

应在空缓存下测量完整请求链。使用第三方时，需要审查它的数据处理方式和可用性；自托管时，应把许可证说明与准确字体版本一起保存在项目中。

除非确实希望使用已安装字体，否则应避免 `local()`：

```css
/* The installed copy may be a different version from the tested web file. */
@font-face {
  font-family: "Atlas";
  src:
    local("Atlas"),
    url("/fonts/atlas-regular.woff2") format("woff2");
}
```

`local()` 可以省掉一次请求，但会让字形和度量依赖未知的本地版本。

## 练习：双字体面家族

现有 `/fonts/newsreader-regular.woff2` 与 `/fonts/newsreader-bold.woff2`。请定义一个使用衬线回退、立即显示回退文字且绝不合成粗体的字体族。

```html
<article class="feature">
  <h1>A durable font setup</h1>
  <p>
    The regular face renders this paragraph. <strong>The bold face renders this
    phrase.</strong>
  </p>
</article>
```

```css
@font-face {
  font-family: "Newsreader Local";
  src: url("/fonts/newsreader-regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Newsreader Local";
  src: url("/fonts/newsreader-bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

.feature {
  max-inline-size: 65ch;
  font-family: "Newsreader Local", Georgia, serif;
  font-synthesis: none;
}
```
