# 解决问题

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/06-troubleshooting

在与布局动画合作时,有数以吨计的"小怪兽"和常见问题. 如果你的布局动画没有达到你所期望的, 这个课程基本上是你所能尝试的众多事物。

## 缩放/打印文本

为了防止文本拉伸或扭曲,将嵌套元素包裹在自己的运动组件中,设置 `layout` 改为: `"position"`:

```jsx
<motion.div layout={true}>
  <motion.p layout="position">
    Hello world!
  </motion.p>
</motion.div>
```

## 开始时抓取文本

如果在过渡开始时,文本“抓”到一个新的位置,那很可能是因为字符本身在变化。 DOM 长方形. 使用 CSS 缩小包装 DOM 字符周围的节点 :

```jsx
<div
  style={{
    display: 'flex',
    justifyContent: 'center',
  }}
>
  <motion.p>
    Centered text
  </motion.p>
</div>
```

(我在这里使用一个内线风格,这样它就完全适合同一个片段. 您可以应用这些样式, 不管您通常会写 CSS!)

## 夹击元素

如果元素显示为舞蹈或滑翔,确保任何嵌套运动组件使用相同的 `transition` 设置 :

```jsx
<motion.div
  transition={CUSTOM_SPRING}
>
  <motion.p
    transition={CUSTOM_SPRING}
  >
    Centered text
  </motion.p>
</motion.div>

const CUSTOM_SPRING = {
  type: 'spring',
  stiffness: 300,
  damping: 45,
}
```

## 弯曲的角落

如果在动画中 角落出现抽搐,请确保您指定 `borderRadius` 明确,使用 `initial`:

```jsx
<motion.div
  initial={{
    borderRadius: 32,
  }}
/>
```

你也可以做同样的事情 `boxShadow`虽然它只用单一的阴影

## 传送要素

对于似乎可以传送到周围的共享布局动画,尝试将所有相关元素包在一个 `LayoutGroup` 元素 :

```jsx
<LayoutGroup>
  <div>
    {someCondition && <motion.div layoutId="some-val" />}
  </div>
  {!someCondition && <motion.div layoutId="some-val" />}
</LayoutGroup>
```

## 失踪因素

如果在共享的布局动画中,元素似乎闪烁出存在,请确保您正在使用 *same value* (单位:千美元) `layoutId` 和 `key`:

```jsx
<motion.div
  layoutId={layoutId}
  key={layoutId} // Not `index` or something else!
/>
```

## 无效的版式 ID

设置时 `layoutId` prop,确保它是一个真实的价值(而不是 `0` 或 `''`):

```jsx
<motion.div
  layoutId={`${uniqueId}-${index}`}
/>
```

## 其他问题

除了我们讨论过的这些小题大作之外,这里还有一些你可能想进一步研究的,在你自己与运动的努力中:

- 如果该元素看起来完全不动画,确保该元素没有设定为
  
  显示: 内置
  
  如果你在动画
  
  <span>
  
  ,
  
  <a>
  
  ,或者其他内含元素,您需要设置
  
  显示: 块
  
  令其能变.
- 如果布局动画出现时
  
  不应该
  
  改为(如: DOM 更改),可以使用
  
  布局旋转
  
  忽略某些变化。

全部检查出来 [Troubleshooting Guide](https://motion.dev/docs/react-layout-animations#troubleshooting) 在“文件”中。
