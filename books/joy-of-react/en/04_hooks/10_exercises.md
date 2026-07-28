# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.02-initial-effect-exercises

Alright, let's get some hands-on practice with `useEffect`!

## Logging a particular value

Below, we have a signup form with several React state variables.

Our goal is to add a `console.log` that fires *only when the value of “email” changes.* We should see the user's email logged in the console whenever they edit that field.

**Acceptance Criteria:**

- Whenever the user changes the value of the “email” state variable, the new value should be logged to the console.
- Nothing should be logged when the user changes another field (for example, their city or postal code).
- The logging should be done inside an effect, not within the
  
  onChange
  
  event handler.

**Stretch Goal:**

- Update the code so that
  
  name
  
  is also logged whenever it changes.

**Solution:**

> Video skipped.

> Solution code
>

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
> There's a subtle semantic difference here. It depends on whether we care *specifically* about the user editing text in this input, or if we want to track the state variable more broadly.
>

>
> In this particular situation, it sorta works out to the same thing, because there's only one place where we're changing the `name` state variable. But suppose the state variable could be changed in *multiple* places, like in our [“Counter 2.0” exercise](https://courses.joshwcomeau.com/joy-of-react/02-state/03.04-use-state-exercises#counter-twozero-2).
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
> In cases like this, I have a clear preference for using an effect. It's a lot more “bulletproof”. I don't have to worry about forgetting to do it in 1 place; I can trust that the side-effect will always fire whenever `count` changes, no matter what the trigger is.
>
> Now, when we only have a single trigger, as we do in this `SignupForm` exercise, I honestly think either approach is fine. If you forced me to choose, I'd still do it in an effect, because it guards against any future changes to the code, where `name` *might* change somewhere else.
>
> I should note, my preferences here diverge from the “official” recommendations 😅. The [React docs](https://react.dev/learn/you-might-not-need-an-effect#sending-a-post-request) encourage you to put stuff like this inside the event handlers. I personally don't see anything wrong with using effects this way, so I'd say you should do whatever makes the most sense to you!
