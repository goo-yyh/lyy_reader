# Fetching on Event

If you've ever built a developer portfolio for yourself, odds are you've implemented a *contact form.* These forms are all over the internet.

Start with two controlled inputs, `email` and `message`, inside a form. Attach an asynchronous function to `onSubmit` and call `event.preventDefault()` so the browser does not perform its default navigation.

Inside the handler, call `fetch` with the test endpoint and set `method` to `POST`. The request body must be serialized with `JSON.stringify({ email, message })`; passing a plain object would produce the unhelpful string `"[object Object]"`. Await `response.json()` to read and validate the server response.

But really, this implementation is not yet complete. We need to *update the UI* so that the user knows what's happening at all times!

## Loading, success, and error statuses

When submitting network requests, we want to update the UI to indicate 3 different statuses:

- Loading
- Success
- Error

Before reading the implementation, decide how each status should affect the form controls, submit button, and feedback message.

Here's how I'd approach it:

- I create a `status` state variable with 4 possible values:

  - idle
  - loading
  - success
  - error
- When the form is submitted, I immediately change the status to loading
- How can we tell if the request succeeds? `fetch` resolves even when the server responds with an HTTP error such as 404 or 500, so we need to check `response.ok` explicitly. We should also validate the documented response shape; this example expects a numeric `json.id`.
- When the status is loading, I'll change the UI in two ways:

  1. All inputs and buttons will be disabled. This is a visual cue that things are happening, while also stopping accidental multi-submissions.
  2. I'll change the button text from "Submit" to "Submitting…". A spinner would also work well.
- When the status is success, we have several options. We could replace the form with a success message, or we could show a small note below the form. We'll want to reset the message, if we choose to continue showing the form.
- For the error status, we'll show a generic error message below the form.

  - HTML validation gives users fast, accessible feedback before the request is sent.
  - Server-side validation remains authoritative: clients can be modified, requests may come from other programs, and data can become invalid between checks. The server should reject invalid input and return a useful error response.

In the example above, we touch on HTML validation. You can learn more on MDN: [“Constraint Validation”](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Constraint_validation).

We also touched on HTTP status codes. You can learn more in the [“HTTP Status Codes” primer lesson 👀](../12_javascript_primer/21_http_status_codes.md).

## Complete implementation

```jsx
import React from 'react';

// Change “/posts” to “/posts/0” to exercise the error state:
const ENDPOINT =
  'https://jsonplaceholder.typicode.com/posts';

function ContactForm() {
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  // idle | loading | success | error
  const [status, setStatus] = React.useState('idle');

  const id = React.useId();
  const emailId = `${id}-email`;
  const messageId = `${id}-message`;

  async function handleSubmit(event) {
    event.preventDefault();

    setStatus('loading');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          message,
        }),
      });
      const json = await response.json();

      if (!response.ok || typeof json.id !== 'number') {
        setStatus('error');
        return;
      }

      setStatus('success');
      setMessage('');
    } catch (error) {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <label htmlFor={emailId}>Email</label>
        <input
          required={true}
          disabled={status === 'loading'}
          id={emailId}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />
      </div>
      <div className="row">
        <label htmlFor={messageId}>Message</label>
        <textarea
          required={true}
          disabled={status === 'loading'}
          id={messageId}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
          }}
        />
      </div>
      <div className="button-row">
        <span className="button-spacer" />
        <button disabled={status === 'loading'}>
          {status === 'loading'
            ? 'Submitting…'
            : 'Submit'}
        </button>
      </div>
      {status === 'success' && <p>Message sent!</p>}
      {status === 'error' && (
        <p>Something went wrong!</p>
      )}
    </form>
  );
}

export default ContactForm;
```

This example uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/), a fake API that accepts the request but does not deliver or persist the message. A production form should post to an application-controlled endpoint that authenticates the request as needed, validates the payload, stores or delivers the message, and returns a documented response schema.

> Catching unexpected errors
>
> The complete implementation handles both server responses and exceptions. Checking `response.ok` catches HTTP failures, while `try` / `catch` handles failures such as a lost connection or invalid JSON.
>
> To guard against this case, we should also wrap the fetch request in a `try` / `catch`:
>
> ```jsx
> async function handleSubmit(event) {
>   event.preventDefault();
>
>   setStatus('loading');
>
>   try {
>     const response = await fetch(ENDPOINT, {
>       method: 'POST',
>       headers: {
>         'Content-Type': 'application/json',
>       },
>       body: JSON.stringify({
>         email,
>         message,
>       }),
>     });
>     const json = await response.json();
>
>     if (!response.ok || typeof json.id !== 'number') {
>       setStatus('error');
>       return;
>     }
>
>     setStatus('success');
>     setMessage('');
>   } catch (err) {
>     setStatus('error');
>   }
> }
> ```
