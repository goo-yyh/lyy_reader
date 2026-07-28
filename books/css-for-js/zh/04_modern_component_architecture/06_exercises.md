# 练习

Source: https://courses.joshwcomeau.com/css-for-js/03-components/06-exercises

好吧,我们开始练习吧!

以下练习包括一些使用香草样式的组件 CSS您的职责是 **convert the styles to use styled-components**.

当你完成的时候, `/styles.css` 文件应该是空的。

## 经常问的问题

这些年来我制造了这么多小FAQ组件. 我们把这个换掉!

你的任务是利用 styled-components 样式 `FrequentlyAskedQuestion` 组件。 您需要迁移所有当前写作的风格 `/styles.css`.

**Solution:**

> 视频跳过 。

## 登录窗体

下面的登录表单使用香草样式 CSS让我们把它迁移到使用 styled-components:

```html
import styled from 'styled-components';

function LoginForm({ handleSubmit }) {
  return (
    <form id="login-form" onSubmit={handleSubmit}>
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
    handleSubmit={(ev) => {
      ev.preventDefault();
      alert('Submitted!')
    }}
  />
);

export default App;
```

**Solution:**

> 视频跳过 。

## 联系卡

下一个是联系卡!

和上次一样,只有一个例外: *you aren't expected to convert any “global” styles*,如背景颜色 `body`下个课我们会讲清楚的

```html
import styled from 'styled-components';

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
    avatarSrc="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
    name="Mittens"
    email="meow@gmail.com"
  />
);

export default App;
```

**Solution:**

> 视频跳过 。
