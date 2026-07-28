# Challenge: Accessible Multi-Step Form

Build a three-step signup flow: personal information, plan selection, and review. The exercise focuses on state ownership, progressive validation, navigation, and focus management.

## Acceptance criteria

- Render one step at a time while preserving entered data.
- Continue only when the visible step satisfies native form validation.
- Allow navigation to the current step and previously reached steps, but not unvalidated future steps.
- Show a summary on the final step and call `onSubmit` with the normalized data.
- Reset all fields and return to the first step.
- Use labels, a fieldset and legend for the radio group, real buttons, and a meaningful current-step indicator.
- Move focus to the new step heading after navigation.
- Do not use alerts as the only feedback mechanism.

## Hints

1. Keep field values and the current step in the parent component.
2. Track the furthest validated step separately from the visible step.
3. A single `<form>` can render different controls at each step. Native `required` and `type="email"` validation applies to the currently rendered controls.
4. Give the heading `tabIndex={-1}` so code can focus it without adding it to the normal Tab order.

## Reference solution

```jsx
import * as React from 'react';

const STEPS = ['Profile', 'Plan', 'Review'];
const PLANS = [
  { value: 'starter', label: 'Starter' },
  { value: 'professional', label: 'Professional' },
  { value: 'team', label: 'Team' },
];

function SignupForm({ onSubmit }) {
  const [step, setStep] = React.useState(0);
  const [furthestStep, setFurthestStep] = React.useState(0);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [plan, setPlan] = React.useState('');
  const headingRef = React.useRef(null);

  React.useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  function goToStep(nextStep) {
    if (nextStep <= furthestStep) {
      setStep(nextStep);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (step < STEPS.length - 1) {
      const nextStep = step + 1;
      setFurthestStep((current) =>
        Math.max(current, nextStep)
      );
      setStep(nextStep);
      return;
    }

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      plan,
    });
  }

  function handleReset() {
    setName('');
    setEmail('');
    setPlan('');
    setStep(0);
    setFurthestStep(0);
  }

  const selectedPlan = PLANS.find(
    (option) => option.value === plan
  );

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <nav aria-label="Signup progress">
        <ol>
          {STEPS.map((label, index) => (
            <li key={label}>
              <button
                type="button"
                disabled={index > furthestStep}
                aria-current={index === step ? 'step' : undefined}
                onClick={() => goToStep(index)}
              >
                {index + 1}. {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <p aria-live="polite">
        Step {step + 1} of {STEPS.length}
      </p>

      {step === 0 && (
        <section aria-labelledby="profile-heading">
          <h2
            id="profile-heading"
            ref={headingRef}
            tabIndex={-1}
          >
            Personal information
          </h2>

          <label htmlFor="preferred-name">Preferred name</label>
          <input
            id="preferred-name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setFurthestStep(0);
            }}
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setFurthestStep(0);
            }}
          />
        </section>
      )}

      {step === 1 && (
        <section aria-labelledby="plan-heading">
          <h2
            id="plan-heading"
            ref={headingRef}
            tabIndex={-1}
          >
            Select a plan
          </h2>

          <fieldset>
            <legend>Plan</legend>
            {PLANS.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="plan"
                  required
                  value={option.value}
                  checked={plan === option.value}
                  onChange={(event) => {
                    setPlan(event.target.value);
                    setFurthestStep((current) =>
                      Math.min(current, 1)
                    );
                  }}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
        </section>
      )}

      {step === 2 && (
        <section aria-labelledby="review-heading">
          <h2
            id="review-heading"
            ref={headingRef}
            tabIndex={-1}
          >
            Review
          </h2>

          <dl>
            <dt>Name</dt>
            <dd>{name.trim()}</dd>
            <dt>Email</dt>
            <dd>{email.trim()}</dd>
            <dt>Plan</dt>
            <dd>{selectedPlan?.label}</dd>
          </dl>
        </section>
      )}

      <div>
        <button type="reset">Reset</button>
        <button type="submit">
          {step === STEPS.length - 1 ? 'Submit' : 'Continue'}
        </button>
      </div>
    </form>
  );
}

export default SignupForm;
```

## Edge cases and tests

Try continuing with every required field empty, with an invalid email, and with no plan. Move backward, edit data, and confirm the review updates. Reset from every step. Submit twice only when intentionally activating twice; a real network request also needs a pending state and server-side idempotency.

Automated tests should cover focus after navigation, disabled future-step buttons, preserved values after moving backward, the payload passed to `onSubmit`, and native keyboard operation. Server validation remains mandatory because browser validation can be bypassed.
