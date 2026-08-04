# 墨读 · 本地书库阅读器

这是一个直接读取仓库 `books/` 目录的本地网页阅读器。支持中英文 Markdown、相对路径图片、Mermaid 图表、章节内目录、跨章节链接、代码高亮、深浅色主题和移动端布局。

## 启动

```bash
npm install
npm run dev
```

浏览器打开终端中显示的地址（默认是 `http://localhost:5173`）。开发服务器会实时扫描 `books/`，新增或删除 Markdown 后不需要维护额外清单。

## 构建与预览

```bash
npm run build
npm run preview
```

预览服务默认运行在 `http://localhost:4173`。阅读器的页面代码会构建到 `dist/`，书籍正文和图片仍从仓库的 `books/` 读取，不会复制一份 155 MB 的书库。

## 书籍目录约定

推荐结构如下：

```text
books/
  book-name/
    en/
      01_section/
        01_chapter.md
    zh/
      01_section/
        01_chapter.md
    images/
      cover.png
```

Markdown 中的相对图片和 `.md` 链接会按照当前文件的位置解析，例如 `../../images/cover.png` 和 `../02_section/03_chapter.md`。
