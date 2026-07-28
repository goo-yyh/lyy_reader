# IconInput

Source: https://courses.joshwcomeau.com/css-for-js/03-components/20-workshop-IconInput

Finally, `IconInput`!

> Video skipped.

**One small correction:** In the end, we use straight-up pixels for the font size and height, and this is a mistake! We should have kept using rems. This is corrected in the solution:

[View the solution code on Github](https://github.com/css-for-js/mini-component-library/blob/solution/src/components/IconInput/IconInput.js)

## Styling placeholder text

We can use the `placeholder` pseudo-element to tweak the styles of our placeholder text:

```jsx
const TextInput = styled.input`
  /* other styles omitted */

  &::placeholder {
    font-weight: 400;
    color: ${COLORS.gray500};
  }
`;
```

## Alternative: Using composition

Something we didn't look at in the video is an alternative solution which uses **composition** instead. Here's what that alternative would look like, omitting the parts that don't need to change:

```jsx
const IconInput = ({
  label,
  icon,
  width = 250,
  size,
  ...delegated
}) => {
  const iconSize = size === 'small' ? 16 : 24;
  const Input = size === 'small'
    ? SmallInput
    : LargeInput;

  return (
    <Wrapper>
      <IconWrapper style={{ '--size': iconSize + 'px' }}>
        <Icon id={icon} size={iconSize} />
      </IconWrapper>
      <Input
        {...delegated}
        style={{
          '--width': width + 'px',
        }}
      />
    </Wrapper>
  );
};

const TextInput = styled.input`
  width: var(--width);
  border: none;
  color: inherit;
  font-weight: 700;
  outline-offset: 2px;

  &::placeholder {
    font-weight: 400;
    color: ${COLORS.gray500};
  }
`;

const SmallInput = styled(TextInput)`
  height: 24px;
  font-size: ${14 / 16}rem;
  border-bottom: 1px solid ${COLORS.black};
  padding-left: 24px;
`;

const LargeInput = styled(TextInput)`
  height: 36px;
  font-size: ${18 / 16}rem;
  border-bottom: 2px solid ${COLORS.black};
  padding-left: 36px;
`;
```

In general, composition approaches like this work best when there are many variants and many differences between each variant; it can be hard to follow the logic otherwise. In this case, however, I think both approaches are equally valid.
