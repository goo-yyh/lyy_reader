# Multi-Step Signup

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.07-multi-step-signup

In this challenge, you'll build a multi-step signup form:

Specifically, we'll be focusing on the front-end parts of this challenge: usability, state management, and component architecture. We won't worry about actually submitting the data anywhere.

You won't be building this from scratch; most of the markup and styles have been provided (though you will need to make some tweaks). Your primary job will be to make it interactive, and manage the state.

## Difficulty

This is a moderately difficult challenge, with lots of little gotchas. That said, I *believe* we cover everything you'd need to know in the course.

Unlike the previous challenges, you may need to tweak the CSS in this one.

## Rules

- No additional third-party packages are allowed.
  
  - the
    
    clsx
    
    utility package has been included to make it easier to apply multiple CSS classes to an element.
- Feel free to google anything you'd like.

## Playground

**Acceptance Criteria:**

- Only 1 step of the form should be shown at a time.
- In the header, there's a list of steps. Users should be able to click each item to jump to the appropriate step.
- The "Continue" button at the bottom should take the user to the next step,
  
  if
  
  they've successfully completed the current step.
- When the user is on the final step, the "Continue" button should instead read "Submit". Clicking the button should trigger a
  
  window.alert
  
  , as a placeholder for sending the data to our backend.
- The "Reset" button should clear all of the form data, and take the user back to Step 1.
- The final result should work for keyboard users, as well as folks who use a screen reader.
- You should give some thought to the overall component architecture.
  
  Feel free to extract new components as you see fit, or to refactor any of the provided code. Pretend you're working on this on-the-job; what would you need to do to get this code production-ready?

```html
import React from 'react';
import clsx from 'clsx';

import StepList from './StepList';
import styles from './SignupForm.module.css';

function SignupForm() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <StepList />
      </header>

      <section className={styles.step}>
        <h2>Personal Information</h2>

        <label>Preferred name:</label>
        <input type="text" />

        <label>Email address:</label>
        <input type="email" />
      </section>

      <section className={styles.step}>
        <h2>Select Plan</h2>

        <ul className={styles.planList}>
          <li>
            <input type="radio" name="plan" value="trial" />
            <label>
              <span className={styles.planTitle}>
                Free Trial
              </span>
              <p>
                Start a 2-week free trial, to test the
                application out and see what you think.
              </p>
            </label>
          </li>
          <li>
            <input
              type="radio"
              name="plan"
              value="advanced"
            />
            <label>
              <span className={styles.planTitle}>
                Advanced Package
              </span>
              <p>
                Take advantage of the full suite of tools.
                For students and professionals.
              </p>
            </label>
          </li>
          <li>
            <input type="radio" name="plan" value="team" />
            <label>
              <span className={styles.planTitle}>
                Team Package
              </span>
              <p>
                Onboard the entire team, for incredible
                synergy and productivity across the
                organization.
              </p>
            </label>
          </li>
        </ul>
      </section>

      <section className={styles.step}>
        <h2>Order Summary</h2>

        <dl>
          <dt>Name:</dt>
          <dd>J. Smith</dd>
          <dt>Email:</dt>
          <dd>smith@acme.test</dd>
          <dt>Plan:</dt>
          <dd>Free Trial</dd>
        </dl>
      </section>

      <section className={styles.actions}>
        <button
          className={clsx(styles.btn, styles.secondary)}
        >
          Reset
        </button>
        <button
          className={clsx(styles.btn, styles.primary)}
        >
          Continue »
        </button>
      </section>
    </div>
  );
}

export default SignupForm;
```

> Hint
>
> We'll want to track which step is currently active in a new state variable. That way, we can conditionally render each of the `<section>` elements, based on whether they're the currently-active step.
>
> You can either store the current step as a string (`"info"`) or a number (`1`). I find it a bit nicer to work with numbers.

> Hint
>
> When the user clicks on one of the numbered list items at the top, it should jump to the selected step. For this to be keyboard-accessible, you'll want to use a `<button>` tag.
>
> Buttons come with built-in styles, but you can remove them with CSS. In my approach, I moved the `stepListItem` class to this new button, and added a couple of declarations:
>
> ```css
> .stepListItem {
>   display: flex;
>   flex-direction: column;
>   align-items: center;
>   gap: 8px;
>   width: 5rem;
>   font-size: 0.875rem;
>   color: hsl(240deg 100% 92%);
>   text-transform: uppercase;
>   font-weight: 500;
>   opacity: 0.6;
>   border: none;
>   background: transparent;
> }
> ```

> Hint
>
> The starter code we're provided with is missing a `<form>` tag. For the best usability, we'll want to wrap all 3 steps in a form, and use the “submit” event. That way, the user can use the "Enter" key to submit the form (when an input is focused).
>
> In my approach, I switched the top-level `<div className={styles.wrapper}>` into a `<form>`.

> Hint
>
> One of the hardest parts of this challenge is making sure that the user has to enter all data before submitting on the final step.
>
> We can get part of the way there, by adding the `required` attribute to all of the `<input>` tags. But the user can still jump to Step 3 by clicking the "3" at the top, without providing a name/email/plan.
>
> Ideally, we should stop the user from proceeding to the next step until they have entered all required info for the step.

## My attempt

> Video skipped.

> Attempt code
>

>
> So, in retrospect, I'm not actually super happy with my attempt. 😅
>
> It feels like weird UX that the user can skip ahead to Step 2 without providing a name/email. I think we should block this from happening, rather than dealing with it on the final "Submit" on Step 3.
>
> For this to work, I'd need to do something like this, for the `StepList` component:
>
> ```jsx
> <StepList
>   steps={[
>     { value: 1, label: 'Info' },
>     { value: 2, label: 'Plan' },
>     { value: 3, label: 'Summary' },
>   ]}
>   currentStep={step}
>   handleChangeStep={(newStep) => {
>     const completedStep1 = name && email && email.includes('@');
>
>     if (newStep >= 2 && !completedStep1) {
>       window.alert('Please provide a name and email before proceeding.')
>       return;
>     }
>
>     if (newStep >= 3 && !plan) {
>       window.alert('Please select a plan before proceeding.')
>       return;
>     }
>
>     setStep(newStep);
>   }}
> />
> ```
>
> Essentially, we'd check whether they're authorized to skip to the selected step, and if not, we'd tell them what the problem is. This is better than making the buttons disabled, since they provide feedback to the user.
>
> I'm using `window.alert` here for convenience, but really, we'd want to do this with custom UI, like a `<Toast>` component. Instead of calling `window.alert()`, we could call `setError("Please select a plan before proceeding")`, and then render a toast if the `error` state exists.
>
> Additionally, in the attempt video, I forgot to make the “plan” required, in terms of the `<input />` radio buttons. And I forgot to add the final `window.alert` that shows the submitted values.
>
> Here's my attempt code, including these improvements:
>
> ```html
> import React from 'react';
> import clsx from 'clsx';
>
> import StepList from './StepList';
> import styles from './SignupForm.module.css';
>
> const PLANS = [
>   {
>     value: 'trial',
>     label: 'Free Trial',
>     description:
>       'Start a 2-week free trial, to test the application out and see what you think.',
>   },
>   {
>     value: 'advanced',
>     label: 'Advanced Package',
>     description:
>       'Take advantage of the full suite of tools. For students and professionals.',
>   },
>   {
>     value: 'team',
>     label: 'Team Package',
>     description:
>       'Onboard the entire team, for incredible synergy and productivity across the organization.',
>   },
> ];
>
> function SignupForm() {
>   const [step, setStep] = React.useState(1);
>
>   const [name, setName] =
>     React.useState('');
>   const [email, setEmail] =
>     React.useState('');
>
>   const [plan, setPlan] =
>     React.useState(null);
>
>   const isFinalStep = step === 3;
>   const selectedPlanData = PLANS.find(
>     (p) => p.value === plan
>   );
>
>   function handleResetForm() {
>     setName('');
>     setEmail('');
>     setPlan(null);
>
>     setStep(1);
>   }
>
>   function handleSubmitForm(event) {
>     event.preventDefault();
>     const nextStep = step + 1;
>
>     if (isFinalStep) {
>       if (!name || !email) {
>         window.alert('missing data');
>         return;
>       }
>
>       window.alert(`Submitted:
>
> Name: ${name}
> Email: ${email}
> Plan: ${selectedPlanData?.label || 'None'}
>       `);
>
>       /*
>         In a real application, this is where we would send the data to the server, something like this:
>
>         fetch('/api/signup', {
>           method: 'POST',
>           body: JSON.stringify({
>             name,
>             email,
>             plan,
>           })
>         })
>       */
>       return;
>     }
>
>     setStep(nextStep);
>   }
>
>   function handleChangeStep(newStep) {
>     const completedStep1 =
>       name &&
>       email &&
>       email.includes('@');
>
>     if (
>       newStep >= 2 &&
>       !completedStep1
>     ) {
>       window.alert(
>         'Please provide a name and email before proceeding.'
>       );
>       return;
>     }
>
>     if (newStep >= 3 && !plan) {
>       window.alert(
>         'Please select a plan before proceeding.'
>       );
>       return;
>     }
>
>     setStep(newStep);
>   }
>
>   return (
>     <form
>       className={styles.wrapper}
>       onSubmit={handleSubmitForm}
>     >
>       <header className={styles.header}>
>         <StepList
>           steps={[
>             {
>               value: 1,
>               label: 'Info',
>             },
>             {
>               value: 2,
>               label: 'Plan',
>             },
>             {
>               value: 3,
>               label: 'Summary',
>             },
>           ]}
>           currentStep={step}
>           handleChangeStep={handleChangeStep}
>         />
>       </header>
>
>       {step === 1 && (
>         <StepOne
>           name={name}
>           email={email}
>           setName={setName}
>           setEmail={setEmail}
>         />
>       )}
>
>       {step === 2 && (
>         <section className={styles.step}>
>           <h2>Select Plan</h2>
>
>           <RadioGroup
>             values={PLANS}
>             currentValue={plan}
>             handleChangeValue={(
>               newPlan
>             ) => {
>               setPlan(newPlan);
>             }}
>           />
>         </section>
>       )}
>
>       {step === 3 && (
>         <section className={styles.step}>
>           <h2>Order Summary</h2>
>
>           <dl>
>             <dt>Name:</dt>
>             <dd>{name}</dd>
>             <dt>Email:</dt>
>             <dd>{email}</dd>
>             <dt>Plan:</dt>
>             <dd>
>               {selectedPlanData?.label ||
>                 '(None selected)'}
>             </dd>
>           </dl>
>         </section>
>       )}
>
>       <section className={styles.actions}>
>         <button
>           type="button"
>           className={clsx(
>             styles.btn,
>             styles.secondary
>           )}
>           onClick={handleResetForm}
>         >
>           Reset
>         </button>
>         <button
>           className={clsx(
>             styles.btn,
>             styles.primary
>           )}
>         >
>           {isFinalStep
>             ? 'Submit'
>             : 'Continue »'}
>         </button>
>       </section>
>     </form>
>   );
> }
>
> function StepOne({
>   name,
>   email,
>   setName,
>   setEmail,
> }) {
>   const id = React.useId();
>
>   return (
>     <section className={styles.step}>
>       <h2>Personal Information</h2>
>
>       <label htmlFor={`name-${id}`}>
>         Preferred name:
>       </label>
>       <input
>         type="text"
>         required={true}
>         id={`name-${id}`}
>         value={name}
>         onChange={(event) => {
>           setName(event.target.value);
>         }}
>       />
>
>       <label htmlFor={`email-${id}`}>
>         Email address:
>       </label>
>       <input
>         type="email"
>         required={true}
>         id={`email-${id}`}
>         value={email}
>         onChange={(event) => {
>           setEmail(event.target.value);
>         }}
>       />
>     </section>
>   );
> }
>
> function RadioGroup({
>   values,
>   currentValue,
>   handleChangeValue,
> }) {
>   const id = React.useId();
>
>   return (
>     <ul className={styles.planList}>
>       {values.map(
>         ({ value, label, description }) => {
>           const optionId = `radio-group-${id}-${value}`;
>
>           return (
>             <li key={value}>
>               <input
>                 type="radio"
>                 id={optionId}
>                 required={true}
>                 name={id}
>                 value={value}
>                 checked={
>                   value === currentValue
>                 }
>                 onChange={() => {
>                   handleChangeValue(value);
>                 }}
>               />
>               <label htmlFor={optionId}>
>                 <span
>                   className={
>                     styles.planTitle
>                   }
>                 >
>                   {label}
>                 </span>
>                 <p>{description}</p>
>               </label>
>             </li>
>           );
>         }
>       )}
>     </ul>
>   );
> }
>
> export default SignupForm;
> ```
