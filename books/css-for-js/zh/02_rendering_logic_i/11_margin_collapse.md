# 外边距折叠

外边距常被比作盒子的“私人空间”。如果两个人都要求相同距离的私人空间，他们之间并不一定要留出两倍距离；两块保护区域可以重叠。

![A person waiting at a bus shelter with a circle showing personal space.](../../images/02_rendering_logic_i_11_01_an_illustration_of_a_bus_shelter_a_person_stands_waiting_for_the_bus_wearing_a_winter_coat_they_have_a_circle_showing_their_personal_space.png)

某些块轴外边距也有类似行为。条件合适时，相邻外边距会**折叠**成一块共享外边距，而不是彼此相加。

```html
<style>
  p {
    margin-block: 24px;
  }
</style>

<p>Paragraph one</p>
<p>Paragraph two</p>
```

第一个段落要求在自己之后留 24px，第二个段落要求在自己之前留 24px。在普通块布局中，两块外边距会折叠，所以段落间距是 24px，而不是 48px。

声明本身并没有改变。开发者工具仍会报告两条 24px 外边距；只是布局时，它们的外边距区域占据了同一片空间。

这种行为有利于建立文档节奏。标题、段落和列表可以分别声明自己需要的空间，而不会让每一对相邻元素都自动得到双倍间距。

外边距折叠的适用范围很窄，而且带有条件：

- 它涉及块布局中相接的块轴外边距。
- 行内轴外边距不会折叠。
- Flex 项和 Grid 项的外边距不会折叠。
- 内边距和边框永远不会折叠。
- 父子关系与空块场景可能把两条以上的外边距并入同一个折叠集合。

最后一点最容易带来意外。子元素的外边距有时会穿过父元素发生折叠，看起来就像外边距跑到了父元素外面。下一篇会精确定义它发生的条件，以及块格式化上下文如何阻止它。

现阶段先保留一个核心模型：**折叠外边距共享空间，而不是相加**。然后再检查格式化上下文，以及盒子之间是否存在分隔物。
