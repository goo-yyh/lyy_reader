# 迭代渲染

在前面的 [“Building a CRM”](../01_fundamentals/17_exercises.md) 练习中，我们提取了一个 `ContactCard` 组件，并用它渲染三个联系人：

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

这个方案可以正常工作，但存在一个潜在问题：**编写代码时，我们并不总能提前拿到这些数据。**

如果我们正在开发 CRM 软件，联系人数据就会是动态的。每位用户拥有不同的联系人，而且这些联系人会不断变化，因此不能像上面这样把三个固定联系人硬编码到界面中。

在 React 中，我们通常通过**迭代**解决这个问题：使用普通的 JavaScript，根据数据动态创建 React 元素。

接下来看看具体做法。
