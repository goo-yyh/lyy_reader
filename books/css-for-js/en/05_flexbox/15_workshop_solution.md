# Workshop Solution

This workshop applies Flexbox to an e-commerce page. Each solution below focuses on the layout decision and remains understandable on its own.

## Exercise 1: Superheader

The superheader contains a marketing message, search field, help link, and cart action. The message absorbs remaining main-axis space so the other controls stay grouped at the logical end.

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

Use `min-height` plus block-axis padding instead of a fixed pixel height. The row can then grow when text wraps or the user increases the default font size.

`margin-inline-end: auto` on the first item consumes positive free space between the message and the control group. `gap` still guarantees local spacing when little free space remains.

## Exercise 2: Centered main header

The navigation should remain centered while a logo occupies the start side. Two equal flexible side regions balance the fixed-content navigation:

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

The two `Side` items receive equal shares, so the navigation's center stays on the header's center while enough space exists. This pattern has a limit: on narrow screens, the navigation and side regions can no longer fit. At that point, switch to a compact navigation design instead of relying on unlimited shrinkage.

The two visual header rows should still sit inside one semantic page `<header>`.

## Exercise 3: Product index columns

Keep the sidebar and main region in logical source order. Give the sidebar a stable basis and let main content use the remainder:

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

`min-width: 0` lets the main column become narrower than its automatic content minimum when the surrounding layout requires it. The breakpoint changes the main axis and releases the sidebar's row-oriented basis.

## Exercise 4: Flexible shoe grid

The grid needs a preferred card width, wrapping, consistent gaps, aligned price rows, and badges that do not affect card sizing.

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

`flex: 1` alone would choose a zero basis, allowing all cards to compete for one line until their minimum sizes forced a break. The explicit `17.1875rem` basis establishes the intended wrapping threshold.

The badge is absolutely positioned, so it does not alter the card's flex base or row height. The image receives its own asymmetric corner radii:

![Image corner radii from the shoe-card design](../../images/05_flexbox_15_01_figma_radius.png)

Applying the radius directly to the image avoids clipping the flag. Putting the radius on a wrapper with `overflow: hidden` would clip any part of the badge that extends outside the wrapper.

The flag's `0.875rem` font size is written as `${14 / 16}rem`, converting 14 pixels against the standard 16-pixel root assumption. Measurements tied to text should remain scalable; the actual root font size is still controlled by the user and document.

## Verification checklist

For the completed page, test:

1. increased default text size and 200% zoom;
2. long navigation and product names;
3. narrow widths before and after each layout breakpoint;
4. keyboard focus order against visual order;
5. right-to-left direction and logical spacing;
6. card wrapping with incomplete final rows;
7. image loading failures and meaningful alternative text.
