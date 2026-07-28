# 练习

下面的练习都从使用全局类名的组件开始。请把它们转换成 styled-components，同时保留原有的标记语义和视觉行为。

每道练习都按以下步骤完成：

1. 从 `styled-components` 导入 `styled`；
2. 把组件拥有的每个类替换成具名样式组件；
3. 将对应声明移出 `styles.css`；
4. 验证 hover、focus 和响应式状态；
5. 真正属于整个应用的默认样式继续留在全局样式表中。

## 常见问题

从下面的组件开始：

```jsx
function FrequentlyAskedQuestion({
  question,
  children,
}) {
  return (
    <section className="faq">
      <h2 className="faq-heading">
        {question}
      </h2>
      <div className="faq-answer">
        {children}
      </div>
    </section>
  );
}
```

```css
.faq {
  padding: 1.25rem;
  border: 1px solid hsl(0deg 0% 80%);
  border-radius: 0.5rem;
}

.faq-heading {
  margin: 0 0 0.75rem;
  font-size: 1.25rem;
}

.faq-answer {
  color: hsl(0deg 0% 30%);
}
```

分别为 section、标题和答案区域创建样式组件。完成后，组件不应再依赖这三个全局类名。

## 登录表单

转换表单及其控件，同时保留 `<label>` 的关联关系和提交行为。

```jsx
function LoginForm({ handleSubmit }) {
  return (
    <form
      className="login-form"
      onSubmit={handleSubmit}
    >
      <label>
        Email:
        <input
          className="input"
          type="email"
          placeholder="me@you.com"
        />
      </label>
      <label>
        Password:
        <input
          className="input"
          type="password"
        />
      </label>
      <button type="submit">Log In</button>
    </form>
  );
}

const App = () => (
  <LoginForm
    handleSubmit={(event) => {
      event.preventDefault();
      alert('Submitted!');
    }}
  />
);
```

```css
.login-form {
  display: grid;
  gap: 1rem;
  max-width: 24rem;
}

.login-form label {
  display: grid;
  gap: 0.375rem;
  font-weight: 600;
}

.input {
  padding: 0.5rem 0.75rem;
  border: 1px solid hsl(0deg 0% 65%);
  border-radius: 0.25rem;
  font: inherit;
}

.input:focus-visible {
  outline: 3px solid hsl(220deg 90% 65%);
  outline-offset: 2px;
}
```

可以把 label 规则嵌套在表单组件中，也可以创建独立的 `StyledLabel`。只要样式归属清晰，两种方案都合理。

## 联系人卡片

把卡片专用规则移入 styled-components，但保留全局 `body` 规则，因为它描述的是应用画布，而不是卡片本身。

```jsx
function ContactCard({
  avatarSrc,
  name,
  email,
}) {
  return (
    <article className="contact-card">
      <img
        alt=""
        src={avatarSrc}
        className="avatar"
      />
      <h2>{name}</h2>
      <p>{email}</p>
    </article>
  );
}

const App = () => (
  <ContactCard
    avatarSrc="/images/cat-profile.jpg"
    name="Mittens"
    email="meow@gmail.com"
  />
);
```

```css
body {
  background: hsl(210deg 20% 95%);
}

.contact-card {
  width: min(100%, 22rem);
  padding: 1.5rem;
  border-radius: 0.75rem;
  background: white;
  box-shadow: 0 0.5rem 1.5rem
    hsl(210deg 20% 20% / 0.12);
  text-align: center;
}

.contact-card h2 {
  margin: 1rem 0 0.25rem;
}

.contact-card p {
  margin: 0;
  color: hsl(0deg 0% 35%);
}

.avatar {
  display: block;
  width: 6rem;
  aspect-ratio: 1;
  margin: 0 auto;
  border-radius: 50%;
  object-fit: cover;
}
```

迁移完成后，只有 `body` 声明应继续保留在全局样式中。最后确认：如果删除整个卡片组件，它的所有组件专用样式也都可以安全删除。
