# 每个事实只有一个来源

单一事实来源并不意味着把所有应用状态都放进一个全局对象，而是每个独立事实都有一个权威负责人。其他组件应接收该值或从中派生信息，而不是维护需要同步的副本。

## 受控与非受控输入框

受控输入框从 React 状态获取当前值：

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

React 状态是权威来源。每次变化都会更新状态，下一次渲染再把值提供给输入框。

非受控输入框则让 DOM 拥有当前值：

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

`defaultValue` 会初始化 DOM 值，但不控制后续编辑。一个输入框在同一生命周期内应选择一种模式；在受控与非受控模式之间切换会造成职责模糊，并触发 React 警告。

## 同一模型也适用于自定义组件

假设外部重置按钮与恒温器都需要改变温度，它们最近的公共父组件就应拥有该状态：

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

`Thermostat` 的温度是受控的：它显示 `value`，并通过 `onChange` 请求变化，不会再保存另一份温度状态。

## 同步陷阱

下面这种混合设计为同一个事实创建了两个负责人：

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

父组件属性与子组件状态可能不一致。Effect 只会在一次渲染提交后运行，每次更新还需要协调两个 setter；遗漏任一更新都会产生隐蔽的重置错误。解决办法是移除一个负责人，而不是增加更多同步逻辑。

## 受控与非受控是 API 维度

这些标签不是对整个组件的绝对分类。对话框可以通过受控 `open` 属性控制可见性，同时把悬停状态保留在本地。应针对每一项有意义的信息分别决定负责人。

可复用组件可以同时提供两套 API：

- 使用 `value` 与 `onChange` 的受控用法；
- 使用 `defaultValue` 与可选 `onChange` 的非受控用法。

实现必须让每个已挂载实例只选择一种模式，记录优先级，并在模式改变时警告或拒绝。`defaultValue` 是初始化器，后续变化会被有意忽略。

## 只把状态移动到必要位置

多个组件需要协调同一事实时，应把状态提升到最近的公共负责人，再向下传递值与事件回调。React 的[在组件间共享状态](https://react.dev/learn/sharing-state-between-components)指南介绍了这一模式。

如果只有一个叶子组件需要某项状态，就应把它保留或下推到该叶子。状态位置过高会增加耦合，也会扩大更新影响的组件树范围。状态位置应服从协调需求：

- 本地交互状态留在本地；
- 共享状态移动到最近的公共负责人；
- 被广泛消费的环境数据可以使用 Context；
- 服务端状态或 URL 状态可以交给外部存储或框架。

目标是让每个事实只有一个负责人，并把它放在仍能协调所有消费者的最低层级。
