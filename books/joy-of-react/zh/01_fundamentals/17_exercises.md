# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.05-component-exercises

## 提取组件

让我们练习创建组件! 在下面的练习中,你会得到一整块 JSX,您的任务是重构代码,以便它使用组件。

### 建立客户关系管理

假设我们在建立CRM? 软件。

我们写了标记来显示3个联系人的联络信息, 但涉及很多重复。 让我们创造一个新的组件, `ContactCard`,并在3个联系人中使用该组件。

**Acceptance Criteria:**

- 一个全新的
  
  联系卡
  
  3 张联系卡中的每一张都应该创建和使用组件
- 任何因卡片而异的位信息,都应该创建道具.

> 什么鬼东西?
>
> 那个 `<dl>` HTML 标签相当模糊, 但一个超级值得的标签!
>
> 它代表“描述清单”,意在用于显示密钥/值对。 例如,许多电子商务平台将以这种格式显示产品细节:
>
> ![Screenshot of the “product details” section on Amazon, describing the physical attributes of a book](../../images/01_fundamentals_17_01_screenshot_of_the_product_details_section_on_amazon_describing_the_physical_attr.png)
>
> [Learn more about this tag on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl)

**Solution:**

> 视频跳过 。

在这个视频中,我们提到有方法可以动态地改变制成的标记. 这被称为“多态主义”,我们在模块4中了解了所有情况。

> 解决方案代码
>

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
