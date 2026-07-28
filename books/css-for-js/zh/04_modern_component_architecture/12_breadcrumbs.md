# 面包屑导航

面包屑用于展示当前页面在内容层级中的位置，并提供返回上级分类的链接。它常见于商店、文档站点以及其他层级较深的信息架构。

![Amazon 商品列表页中高亮显示的面包屑导航](../../images/04_modern_component_architecture_12_01_a_screenshot_of_an_amazon_listing_page_with_the_breadcrumbs_highlighted.png)

![悠悠球商店列表页中高亮显示的面包屑导航](../../images/04_modern_component_architecture_12_02_a_screenshot_of_a_yoyo_store_listing_page_with_the_breadcrumbs_highlighted.png)

## 结构与可访问性

[WAI-ARIA 面包屑模式](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/)建议：

- 使用带可访问名称的导航 landmark；
- 用有序列表表达层级关系；
- 之前的层级使用链接；
- 代表当前页面的项目设置 `aria-current="page"`；
- 装饰性分隔符不能暴露成导航内容。

DOM 顺序应从最宽泛的层级排列到最具体的层级。仅在视觉上改变顺序，会让键盘用户和屏幕阅读器用户更难理解结构。

## 实现

```jsx
import styled from 'styled-components';

const Breadcrumbs = ({ children }) => {
  return (
    <nav aria-label="Breadcrumb">
      <BreadcrumbList>{children}</BreadcrumbList>
    </nav>
  );
};

const Crumb = ({
  href,
  isCurrentPage = false,
  children,
}) => {
  return (
    <CrumbWrapper>
      <CrumbLink
        href={href}
        aria-current={
          isCurrentPage ? 'page' : undefined
        }
      >
        {children}
      </CrumbLink>
    </CrumbWrapper>
  );
};

const App = () => (
  <Breadcrumbs>
    <Crumb href="/">Home</Crumb>
    <Crumb href="/living">Living Room</Crumb>
    <Crumb href="/living/couches">
      Couches
    </Crumb>
    <Crumb
      href="/living/couches/sectionals"
      isCurrentPage
    >
      Sectionals
    </Crumb>
  </Breadcrumbs>
);

const BreadcrumbList = styled.ol`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const CrumbWrapper = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  & + &::before {
    content: '';
    width: 0.45em;
    height: 0.45em;
    border-top: 1px solid;
    border-right: 1px solid;
    opacity: 0.45;
    transform: rotate(45deg);
  }
`;

const CrumbLink = styled.a`
  color: inherit;
  text-underline-offset: 0.2em;

  &[aria-current='page'] {
    font-weight: 700;
    text-decoration: none;
  }

  &:hover {
    text-decoration-thickness: 0.15em;
  }

  &:focus-visible {
    outline: 3px solid royalblue;
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

export default App;
```

分隔符由空伪元素的边框绘制，因此不会引入可能被读成内容的斜杠字符。相邻兄弟选择器 `& + &::before` 只会在前面已有面包屑时添加分隔符。

## 练习

在不削弱语义的前提下扩展组件：

1. 添加 `maxItems` 选项，在窄布局中把中间层级折叠到省略号菜单中。
2. 使用真正的按钮和菜单实现，确保隐藏层级仍能通过键盘访问。
3. 测试较长的翻译标签以及换行情况。
4. 确认当前页面不依赖颜色也能被识别。
