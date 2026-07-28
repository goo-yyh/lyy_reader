# 重复

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06-iteration

在最近的一次演习中, [“Building a CRM”](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.05-component-exercises#building-a-crm)我们提取了一个 `ContactCard` 组件并用于我们三个联系人:

```jsx
<ul>
  <ContactCard
    name="Sunita Kumar"
    job="Electrical Engineer"
    email="sunita.kumar@acme.co"
  />
  <ContactCard
    name="Henderson G. Sterling II"
    job="Receptionist"
    email="henderson-the-second@acme.co"
  />
  <ContactCard
    name="Aoi Kobayashi"
    job="President"
    email="kobayashi.aoi@acme.co"
  />
</ul>
```

这个解决方案是可行的,但有一个潜在的问题: **we won't always have the data when we write the code.**

如果我们正在建立CRM软件,这个数据将是动态的. 每个用户都会有一套单独的联系人,这些联系人会不断更改. 我们不能用硬码3 随机接触这样的!

内 React,我们通常通过使用 *iteration*我们积极创建这些 React 使用原始的、未添加的元素 JavaScript.

让我们看看如何。
