# 图标输入

Source: https://courses.joshwcomeau.com/css-for-js/03-components/20-workshop-IconInput

终于 `IconInput`!

> 视频跳过 。

**One small correction:** 最后我们用直立的像素来表示字体大小和高度,这是个错误! 我们应该继续使用rem斯。 解决办法对此作了纠正:

[View the solution code on Github](https://github.com/css-for-js/mini-component-library/blob/solution/src/components/IconInput/IconInput.js)

## 样式占位符文本

我们可以使用 `placeholder` 修改占位符文本样式的伪元素 :

```jsx
const TextInput = styled.input`
  /* other styles omitted */

  &::placeholder {
    font-weight: 400;
    color: ${COLORS.gray500};
  }
`;
```

## 备选案文:使用成分

我们没有在视频中看到的东西 是另一种解决方案,它使用 **composition** 相反。 这个选择看起来是这样的,省略了不需要改变的部分:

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

一般而言,当每个变体之间有许多变体和许多差异时,这种组成方法最能奏效;否则很难遵循逻辑。 然而,在这种情况下,我认为两种办法同样有效。
