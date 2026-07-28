# Exercises

Source: https://courses.joshwcomeau.com/css-for-js/03-components/06-exercises

Alright, let's get some hands-on practice!

The exercises below include some components styled using vanilla CSS. Your job is to **convert the styles to use styled-components**.

By the time you're done, the `/styles.css` file should be empty.

## Frequently Asked Question

I've built so many little FAQ components over the years. Let's convert this one!

Your mission is to use styled-components to style the `FrequentlyAskedQuestion` component. You'll need to migrate all of the styles currently written in `/styles.css`.

**Solution:**

> Video skipped.

## Login Form

The login form below is styled using vanilla CSS. Let's migrate it to use styled-components:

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

> Video skipped.

## Contact card

Next up, a contact card!

Same deal as last time, with one exception: *you aren't expected to convert any “global” styles*, like the background color on `body`. We'll cover that in the next lesson.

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

> Video skipped.
