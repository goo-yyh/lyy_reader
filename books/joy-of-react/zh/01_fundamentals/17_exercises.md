# 练习

## 提取组件

下面练习如何创建组件。起始代码提供一段 JSX，任务是重构它，把重复结构提取成组件。

### 构建 CRM 联系人列表

假设我们正在开发一套 CRM 软件。

当前标记显示了三位联系人的信息，但包含大量重复。请创建 `ContactCard` 组件，并用它渲染三张联系人卡片。

**验收条件：**

- 创建一个新的 `ContactCard` 组件，并让三张联系人卡片都使用它。
- 卡片之间所有会变化的信息都应通过 prop 传入。

> `<dl>` 是什么？
>
> `<dl>` 是不太常见但很实用的 HTML 元素。
>
> 它表示“描述列表”（Description List），适合展示键值对。例如，电商网站常用这种结构显示商品详情：
>
> ![Amazon 商品详情区域，列出一本书的物理属性](../../images/01_fundamentals_17_01_screenshot_of_the_product_details_section_on_amazon_describing_the_physical_attr.png)
>
> 可以在 [MDN 的 `<dl>` 文档](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl)中了解更多。

**解答：**

下面的实现固定使用 `<li>` 作为根元素。更灵活的组件也可以根据 prop 动态决定渲染哪种标签，这种技术称为“多态”，会在组件设计模块中介绍。

> 解答代码
>
> ```jsx
> function ContactCard({ name, job, email }) {
>   return (
>     <li className="contact-card">
>       <h2>{name}</h2>
>       <dl>
>         <dt>Job</dt>
>         <dd>{job}</dd>
>         <dt>Email</dt>
>         <dd>{email}</dd>
>       </dl>
>     </li>
>   );
> }
>
> function App() {
>   return (
>     <ul>
>       <ContactCard
>         name="Sunita Kumar"
>         job="Electrical Engineer"
>         email="sunita.kumar@acme.co"
>       />
>       <ContactCard
>         name="Henderson G. Sterling II"
>         job="Receptionist"
>         email="henderson-the-second@acme.co"
>       />
>       <ContactCard
>         name="Aoi Kobayashi"
>         job="President"
>         email="kobayashi.aoi@acme.co"
>       />
>     </ul>
>   );
> }
>
> export default App;
> ```
