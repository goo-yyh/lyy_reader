# 面包屑

Source: https://courses.joshwcomeau.com/css-for-js/03-components/11-breadcrumbs

好了,足够理论了,我们造一些组件!

我们从一个开始 `Breadcrumbs` 组件。 面包屑(Breadcrumbs)是您经常在电子商务上市页面的顶端找到的有用的导航链接. 它们显示了内容结构的层次,并让你快速跳到父类或祖父母类页面.

![A screenshot of an Amazon listing page with the breadcrumbs highlighted](../../images/04_modern_component_architecture_12_01_a_screenshot_of_an_amazon_listing_page_with_the_breadcrumbs_highlighted.png)

![A screenshot of a yoyo store listing page, with the breadcrumbs highlighted](../../images/04_modern_component_architecture_12_02_a_screenshot_of_a_yoyo_store_listing_page_with_the_breadcrumbs_highlighted.png)

我们将会建造一个能制造面包屑的部件。 以下是我们将创建的UI:

**For this lesson, you have a choice:**

- 你可以把这当作一个练习, 并尝试执行在那个剪辑中显示的UI。
- 或者,你可以把这当作一个典型的视频课, 看看我如何实施这个UI。

下面是空白画布:

这是视频,我走过 如何构建这个组件:

> 视频跳过 。

检查一下 [WAI-ARIA guidelines for Breadcrumbs](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/),并附有 [specific implementation](https://www.w3.org/TR/wai-aria-practices/examples/breadcrumb/index.html).

在以上视频中,我忽略了添加 `aria-current="page"`,以表示最终面包屑是当前页面的参考. 我在下面的代码中加入了它:

```jsx
import styled from 'styled-components';

const Breadcrumbs = ({ children }) => {
  return (
    <nav aria-label="Breadcrumb">
      <BreadcrumbList>{children}</BreadcrumbList>
    </nav>
  );
};

const Crumb = ({ href, isCurrentPage, children }) => {
  return (
    <CrumbWrapper>
      <CrumbLink
        href={href}
        aria-current={isCurrentPage ? 'page' : undefined}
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
    <Crumb href="/living/couch">Couches</Crumb>
    <Crumb href="/living/couch/sectional">
      Sectionals
    </Crumb>
  </Breadcrumbs>
);

const BreadcrumbList = styled.ol`
  padding: 0;
  margin: 0;
  list-style-type: none;
`;

const CrumbWrapper = styled.li`
  display: inline;
  --spacing: 12px;

  &:not(:first-of-type) {
    margin-left: var(--spacing);

    &::before {
      content: '/';
      opacity: 0.25;
      margin-right: var(--spacing);

      /*
        Note: The ideal version of this solution
        would instead use a transformed border,
        to avoid using a real character which
        could be announced by screen readers.

        For example, something like this:

          content: '';
          display: inline-block;
          transform: rotate(15deg);
          border-right: 1px solid;
          margin-right: var(--spacing);
          height: 0.8em;
       */
    }
  }
`;

const CrumbLink = styled.a`
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: revert;
  }
`;

export default App;
```
