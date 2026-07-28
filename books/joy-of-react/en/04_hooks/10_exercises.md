# Exercises

Alright, let's get some hands-on practice with `useEffect`!

## Logging a particular value

Below, we have a signup form with several React state variables.

Our goal is to add a `console.log` that reflects the `email` dependency. It will run once after the initial commit with the empty value, and again whenever the committed `email` value changes.

**Acceptance Criteria:**

- Log the initial `email` value after mount and the new value after each committed `email` change.
- Nothing should be logged when the user changes another field (for example, their city or postal code).
- The logging should be done inside an effect, not within the `onChange` event handler.

**Stretch Goal:**

- Update the code so that `name` is also logged whenever it changes.

## Solution

> Solution code
>
> **Solution 1: A single effect**
>
> ```jsx
> React.useEffect(() => {
>   console.log({ name, email });
> }, [name, email]);
> ```
>
> **Solution 2: Two independent effects**
>
> ```jsx
> React.useEffect(() => {
>   console.log({ email });
> }, [email]);
>
> React.useEffect(() => {
>   console.log({ name });
> }, [name]);
> ```

## Effect or event handler?

> What's the best practice here?
>
> A few students have asked if we should *really* be using `useEffect` here. Wouldn't it be better to add the log to the event handler instead?
>
> ```jsx
> <Field
>   id="name"
>   label="Preferred Name"
>   value={name}
>   onChange={(event) => {
>     setName(event.target.value);
>
>     console.log(event.target.value);
>   }}
> />
> ```
>
> There is a semantic difference. If the work happens because the user edited this field, put it in the corresponding event handler. If an external system must stay synchronized with `name` regardless of which code path changes it, an Effect can express that state-based requirement.
>
> In this exercise there is only one editing path, so an event handler is the simpler production choice. The Effect solution is included to practice dependencies. A component with several state-changing paths might instead need state-based synchronization:
>
> ```jsx
> <div className="button-row">
>   <button
>     onClick={() => {
>       const nextCount = count + 1;
>       setCount(nextCount);
>
>       // We'd have to do it here...
>       console.log(nextCount);
>     }}
>   >
>     Increase
>   </button>
>   <button
>     onClick={() => {
>       const nextCount = count + 10;
>       setCount(nextCount);
>
>       // ...and here...
>       console.log(nextCount);
>     }}
>   >
>     Increase by 10
>   </button>
>   {/* ...and for each of the 6 buttons! */}
> </div>
> ```
>
> Do not add an Effect merely to guard against hypothetical future code. Choose based on why the work must run today. React's [Effect guidance](https://react.dev/learn/you-might-not-need-an-effect#sending-a-post-request) recommends event handlers for event-specific work and Effects for synchronization caused by rendering or reactive state.
