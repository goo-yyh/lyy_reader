# 组合页面查询与组件查询

页面级媒体查询和组件级容器查询可以描述同一界面的不同层次。

以邮件阅读器为例。宽页面把元数据放在正文旁边：

![宽版邮件布局中，元数据位于正文旁边](../../images/06_responsive_css_19_01_web_copy_of_an_email_the_first_column_taking_up_roughly_one_third_of_the_available_space_shows_the_metadata_like_the_sender_the_subject_line_and_the_date_the_second_column_filling_the_remaining_space_shows_the_body_of_an_email.png)

窄页面则把元数据堆叠到正文上方：

![窄版邮件布局中，元数据位于正文上方](../../images/06_responsive_css_19_02_same_email_as_before_except_on_a_narrower_screen_the_layout_shifts_to_a_single_column_with_the_metadata_stacked_above_the_main_content.png)

视口跨入单栏布局时，元数据区域反而可能变得**更宽**。因此它的内部设计与视口宽度并不存在单调关系。

## 脆弱的纯视口方案

只使用视口查询，可能需要多个彼此无关的区间：

```css
@media (35rem <= width < 42rem), (width >= 60rem) {
  .metadata-list {
    /* Wide metadata layout */
  }
}
```

这些阈值依赖页面栏宽、gap 和 padding。即使只是改动无关区域，也可能让它们失效。

## 拆开两个决定

让媒体查询管理页面构图，再让元数据容器管理自己的内部构图：

```html
<article class="email-layout">
  <aside class="metadata-region">
    <dl class="metadata-list">
      <div>
        <dt>From</dt>
        <dd>Avery Chen</dd>
      </div>
      <div>
        <dt>Reply-to</dt>
        <dd>support@example.com</dd>
      </div>
      <div>
        <dt>Sent</dt>
        <dd>July 9, 2026</dd>
      </div>
    </dl>
  </aside>

  <section class="message">
    <h1>Some thoughts about passion</h1>
    <p>The message body begins here.</p>
  </section>
</article>
```

```css
.email-layout {
  display: grid;
  grid-template-columns: minmax(14rem, 1fr) minmax(0, 2fr);
  gap: 2rem;
}

@media (width < 48em) {
  .email-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

.metadata-region {
  container: metadata / inline-size;
}

.metadata-list {
  display: grid;
  gap: 0.75rem;
  margin: 0;
}

.metadata-list > div {
  min-inline-size: 0;
}

.metadata-list dt {
  font-weight: bold;
}

.metadata-list dd {
  margin: 0;
  overflow-wrap: anywhere;
}

@container metadata (inline-size >= 22rem) {
  .metadata-list > div {
    display: grid;
    grid-template-columns: 6rem minmax(0, 1fr);
    gap: 1rem;
  }
}
```

`48em` 媒体断点回答“整个页面何时堆叠”；`22rem` 容器断点回答“每行元数据何时有能力分成两栏”。每个阈值都直接绑定到自己控制的内容。

紧凑状态是基础状态，因此即使不支持容器查询，结果仍然可用。渐进增强应从最不容易溢出的状态开始。

## 命名容器与嵌套容器

未命名查询会选择最近、符合条件的祖先。容器名称可以避免组件因为后来新增内层容器而意外改换查询对象：

```css
.page-shell {
  container: page / inline-size;
}

.metadata-region {
  container: metadata / inline-size;
}

@container page (inline-size >= 70rem) {
  .message {
    columns: 2;
  }
}

@container metadata (inline-size >= 22rem) {
  .metadata-list > div {
    grid-template-columns: 6rem minmax(0, 1fr);
  }
}
```

容器名称是区分大小写的标识符。简写中斜线前是名称，斜线后是类型。

这种分层模式可以推广到仪表盘卡片、窗格内工具栏、侧边栏内表格和 CMS 布局中的内容块：环境级决定使用媒体查询，可复用组件的决定使用容器查询。
