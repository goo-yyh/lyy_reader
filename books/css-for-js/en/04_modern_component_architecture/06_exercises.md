# Exercises

These exercises start with components that use global class names. Convert each component to styled-components while preserving its markup semantics and visual behavior.

For every exercise:

1. import `styled` from `styled-components`;
2. replace each component-owned class with a named styled component;
3. move the corresponding declarations out of `styles.css`;
4. verify hover, focus, and responsive states;
5. leave true application-wide defaults in the global stylesheet.

## Frequently Asked Question

Start with this component:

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

Create styled equivalents for the section, heading, and answer. The final component should not depend on the three global class names.

## Login Form

Convert the form and its controls. Preserve the `<label>` associations and the submit behavior.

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

Decide whether the label rule should be nested inside the form component or represented by its own `StyledLabel`. Either solution is valid if ownership remains clear.

## Contact Card

Move the card-specific rules into styled-components, but leave the `body` rule global because it describes the application canvas rather than the card.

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

After the migration, only the `body` declaration should remain global. Confirm that deleting the card component would also make all of its component-specific styles safe to delete.
