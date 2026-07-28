# 工作坊解法

这个工作坊把 Flexbox 应用于电商页面。下面每个解法都聚焦布局决策，并且可以独立阅读。

## 练习一：顶部信息栏

顶部信息栏包含营销信息、搜索框、帮助链接和购物袋操作。营销信息会吸收主轴剩余空间，让其他控件作为一组留在逻辑终点。

```jsx
import styled from 'styled-components';

function SuperHeader() {
  return (
    <Wrapper>
      <MarketingMessage>
        Free shipping on domestic orders over $75!
      </MarketingMessage>
      <input
        type="search"
        aria-label="Search products"
        placeholder="Search"
      />
      <HelpLink href="/help">Help</HelpLink>
      <CartButton type="button" aria-label="Shopping bag">
        Bag
      </CartButton>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 2.5rem;
  padding: 0.25rem 2rem;
  background: hsl(220deg 15% 15%);
  color: hsl(220deg 10% 85%);
  font-size: 0.875rem;
`;

const MarketingMessage = styled.p`
  margin: 0;
  margin-inline-end: auto;
  color: white;
`;

const HelpLink = styled.a`
  color: inherit;
  text-underline-offset: 0.2em;
`;

const CartButton = styled.button`
  color: inherit;
  background: transparent;
  border: 1px solid currentColor;
`;

export default SuperHeader;
```

应使用 `min-height` 配合块轴内边距，而不是固定像素高度。这样，文字换行或用户增大默认字号时，信息栏仍能按需增高。

第一个项目的 `margin-inline-end: auto` 会吸收营销信息与控件组之间的正自由空间。剩余空间很少时，`gap` 仍能保证局部间距。

## 练习二：居中的主导航

导航需要保持居中，而标志位于起始侧。两个相等的弹性侧区可以平衡中间由内容决定尺寸的导航：

```jsx
function MainHeader() {
  return (
    <HeaderRoot>
      <Side>
        <LogoLink href="/">Sole &amp; Ankle</LogoLink>
      </Side>
      <Nav aria-label="Primary">
        <a href="/sale">Sale</a>
        <a href="/new">New releases</a>
        <a href="/men">Men</a>
        <a href="/women">Women</a>
      </Nav>
      <Side aria-hidden="true" />
    </HeaderRoot>
  );
}

const HeaderRoot = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: baseline;
  min-height: 4.5rem;
  padding: 0.75rem 2rem;
  border-block-end: 1px solid hsl(220deg 10% 80%);
`;

const Side = styled.div`
  flex: 1 1 0;
  min-width: 0;
`;

const Nav = styled.nav`
  flex: 0 1 auto;
  display: flex;
  gap: clamp(1rem, 4vw, 3rem);
  margin-inline: 1rem;
`;

const LogoLink = styled.a`
  color: inherit;
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
`;
```

两个 `Side` 项目获得相同份额，因此只要空间足够，导航中心就会与页头中心重合。这种模式也有边界：窄屏上，导航与两个侧区最终无法同时容纳。此时应切换为紧凑导航设计，而不是依赖无限收缩。

两行视觉页头在语义上仍应共同放进同一个页面 `<header>`。

## 练习三：商品索引双栏

让侧边栏和主内容保持合理的源代码顺序。侧边栏采用稳定基准尺寸，主内容占据其余空间：

```jsx
function ProductIndex() {
  return (
    <IndexLayout>
      <Sidebar aria-label="Product categories">
        <a href="/lifestyle">Lifestyle</a>
        <a href="/running">Running</a>
        <a href="/training">Training</a>
      </Sidebar>
      <MainColumn>
        <IndexHeader>
          <h1>Running</h1>
          <label>
            Sort
            <select name="sort">
              <option value="newest">Newest releases</option>
              <option value="price">Price</option>
            </select>
          </label>
        </IndexHeader>
      </MainColumn>
    </IndexLayout>
  );
}

const IndexLayout = styled.div`
  display: flex;
  align-items: baseline;
  gap: 2rem;

  @media (max-width: 48rem) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const Sidebar = styled.nav`
  flex: 0 0 15.5rem;

  a {
    display: block;
  }

  @media (max-width: 48rem) {
    flex-basis: auto;
  }
`;

const MainColumn = styled.section`
  flex: 1 1 auto;
  min-width: 0;
`;

const IndexHeader = styled.header`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
`;
```

`min-width: 0` 允许主栏在外层布局需要时小于自动内容最小值。断点会切换主轴，并释放侧边栏为横向布局设置的基准尺寸。

## 练习四：弹性鞋款网格

网格需要具备期望卡片宽度、自动换行、一致间距、对齐的价格行，以及不影响卡片尺寸的徽标。

```jsx
function ShoeGrid({ shoes }) {
  return (
    <Grid>
      {shoes.map((shoe) => (
        <ShoeCard key={shoe.id} {...shoe} />
      ))}
    </Grid>
  );
}

function ShoeCard({
  imageSrc,
  imageAlt,
  name,
  price,
  badge,
}) {
  return (
    <Card>
      <ImageWrapper>
        <Image src={imageSrc} alt={imageAlt} />
        {badge ? <Flag>{badge}</Flag> : null}
      </ImageWrapper>
      <CardRow>
        <h2>{name}</h2>
        <span>{price}</span>
      </CardRow>
    </Card>
  );
}

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
`;

const Card = styled.article`
  flex: 1 1 17.1875rem;
  min-width: 0;
`;

const ImageWrapper = styled.div`
  position: relative;
`;

const Image = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 1rem 1rem 0.25rem 0.25rem;
`;

const CardRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;

  h2 {
    min-width: 0;
    margin: 0;
    font: inherit;
    font-weight: 600;
  }
`;

const Flag = styled.span`
  position: absolute;
  inset-block-start: 0.75rem;
  inset-inline-end: -0.25rem;
  min-height: 2rem;
  padding-inline: 0.625rem;
  border-radius: 0.125rem;
  background: hsl(345deg 80% 45%);
  color: white;
  font-size: ${14 / 16}rem;
  font-weight: 700;
  line-height: 2rem;
`;
```

如果只写 `flex: 1`，零基准尺寸会让所有卡片先竞争同一行，直到最小尺寸迫使它们换行。显式的 `17.1875rem` 基准尺寸建立了预期的换行阈值。

徽标使用绝对定位，因此不会改变卡片的 Flex 基准尺寸或行高。图片自身获得不对称圆角：

![鞋款卡片设计中的图片圆角](../../images/05_flexbox_15_01_figma_radius.png)

把圆角直接应用到图片，可以避免裁切徽标。如果把圆角放在包装元素上并设置 `overflow: hidden`，徽标伸出包装元素的部分也会被裁掉。

徽标的 `0.875rem` 字号写成 `${14 / 16}rem`，即按照常见的 16 像素根字号假设把 14 像素换算为 rem。与文字相关的尺寸应保持可缩放；真正的根字号仍由用户与文档控制。

## 验证清单

完成页面后，请测试：

1. 增大默认文字尺寸以及 200% 缩放；
2. 较长的导航和商品名称；
3. 每个布局断点前后的窄宽度；
4. 键盘焦点顺序与视觉顺序；
5. 从右到左的方向与逻辑间距；
6. 最后一行卡片数量不足时的换行结果；
7. 图片加载失败以及有意义的替代文字。
