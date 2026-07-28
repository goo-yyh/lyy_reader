# One Source of Truth per Fact

A single source of truth does not mean putting all application state in one global object. It means that each independent fact has one canonical owner. Other components receive that value or derive information from it instead of maintaining synchronized copies.

## Controlled and uncontrolled inputs

A controlled input gets its current value from React state:

```jsx
function NameField() {
  const [name, setName] =
    React.useState('');

  return (
    <label>
      Name
      <input
        value={name}
        onChange={(event) => {
          setName(event.target.value);
        }}
      />
    </label>
  );
}
```

React state is canonical. Every change updates state, and the next render supplies the input value.

An uncontrolled input lets the DOM own the current value:

```jsx
function NameField() {
  return (
    <label>
      Name
      <input defaultValue="Ada" />
    </label>
  );
}
```

`defaultValue` initializes the DOM value but does not control later edits. Choose one mode for a given input's lifetime; switching between controlled and uncontrolled modes creates ambiguous ownership and React warnings.

## The same model applies to custom components

Suppose an external reset button and a thermostat both need to change the temperature. Their closest common parent should own it:

```jsx
function TemperatureSettings() {
  const [temperature, setTemperature] =
    React.useState(25);

  return (
    <section>
      <button
        type="button"
        onClick={() => {
          setTemperature(25);
        }}
      >
        Reset temperature
      </button>

      <Thermostat
        value={temperature}
        min={10}
        max={32}
        onChange={setTemperature}
      />
    </section>
  );
}

function Thermostat({
  value,
  min,
  max,
  onChange,
}) {
  return (
    <div className="thermostat">
      <output aria-live="polite">
        {value}°
      </output>
      <div className="temperature-controls">
        <button
          type="button"
          aria-label="Decrease temperature"
          disabled={value <= min}
          onClick={() => {
            onChange(
              Math.max(min, value - 1)
            );
          }}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Increase temperature"
          disabled={value >= max}
          onClick={() => {
            onChange(
              Math.min(max, value + 1)
            );
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}
```

`Thermostat` is controlled for temperature: it displays `value` and requests changes with `onChange`. It does not keep another temperature state.

## The synchronization trap

This hybrid creates two owners for the same fact:

```jsx
function Thermostat({
  value,
  onChange,
}) {
  const [
    internalValue,
    setInternalValue,
  ] = React.useState(value);

  React.useEffect(() => {
    setInternalValue(value);
  }, [value]);

  function increment() {
    const nextValue = internalValue + 1;
    setInternalValue(nextValue);
    onChange(nextValue);
  }

  return (
    <button
      type="button"
      onClick={increment}
    >
      {internalValue}°
    </button>
  );
}
```

The parent prop and child state can disagree. The Effect runs only after a render commits, every update needs two coordinated setters, and omitting either update creates subtle reset bugs. The fix is to remove one owner, not to add more synchronization.

## Controlled and uncontrolled are API dimensions

These labels are not absolute classifications for an entire component. A dialog might receive a controlled `open` prop while keeping hover state locally. Decide ownership for each meaningful piece of information.

A reusable component can offer both APIs:

- `value` with `onChange` for controlled use;
- `defaultValue` with optional `onChange` for uncontrolled use.

The implementation must select one mode per mounted instance, document precedence, and warn or reject if the mode changes. `defaultValue` is an initializer; later changes to it are intentionally ignored.

## Move state only as far as necessary

When several components must coordinate a fact, lift that state to their closest common owner and pass values and event callbacks down. This is the pattern described in React's guide to [sharing state between components](https://react.dev/learn/sharing-state-between-components).

If only one leaf needs a piece of state, keep or push it down to that leaf. Unnecessarily high state increases coupling and broadens the part of the tree affected by its updates. State location should follow coordination needs:

- local interaction state stays local;
- shared state moves to the nearest common owner;
- widely consumed ambient data may use Context;
- server or URL state may belong to an external store or framework.

The goal is one owner for each fact, placed at the lowest level that can still coordinate every consumer.
