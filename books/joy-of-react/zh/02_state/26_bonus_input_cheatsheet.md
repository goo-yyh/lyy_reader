# 附加：输入控件速查表

Web 平台提供了许多不同的表单控件，要准确记住每一种控件使用哪些属性并不容易。

本课是一份附录，集中说明最常见表单输入控件的用法，可以在构建表单时作为快速参考。

## 文本输入框

对于受控文本输入框，我们把 React state 绑定到 `value` 属性。对于非受控文本输入框，则可以使用 `defaultValue` 设置初始值。

### 注意事项

使用受控文本输入框时，初始 state 一定要设为空字符串 `''`。否则，输入框从非受控切换为受控时，可能触发各种边界问题。

```jsx
// 🚫 Incorrect:
const [email, setEmail] = React.useState();

// ✅ Correct:
const [email, setEmail] = React.useState('');
```

如果想进一步了解为什么必须这样做，可以参阅 [“Data Binding” 课程](../02_state/12_data_binding.md)。

### 文本输入框的变体

除了普通文本输入框，还可以使用不同的“格式化”文本输入类型，分别接收电子邮件地址、电话号码和密码等内容。

**好消息是：** 从数据绑定角度看，这些变体的工作方式完全相同。

例如，可以这样绑定 `password` 输入框：

```jsx
const [secret, setSecret] = React.useState('');

<input
  type="password"
  value={secret}
  onChange={(event) => {
    setSecret(event.target.value);
  }}
/>
```

除了文本输入框的各种变体，`<input>` 标签还可以通过不同的 `type` 变成完全不同的表单控件。后文会介绍[单选按钮](../02_state/26_bonus_input_cheatsheet.md)、[复选框](../02_state/26_bonus_input_cheatsheet.md)，以及滑块和颜色选择器等[特殊输入控件](../02_state/26_bonus_input_cheatsheet.md)。

## 多行文本框

在 React 中，`<textarea>` 元素的工作方式与文本输入框完全相同。使用 `value` 把它绑定到 React state；对于**非受控**组件，则使用 `defaultValue` 设置初始值。

受控多行文本框的完整写法如下：

```jsx
import React from 'react';

function App() {
  const [comment, setComment] = React.useState('');

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label htmlFor="comment-field">
          Share your experiences:
        </label>
        <textarea
          id="comment-field"
          value={comment}
          onChange={event => {
            setComment(
              event.target.value
            );
          }}
        />
      </form>

      <p>
        <strong>Current value:</strong>
        {comment || '(empty)'}
      </p>
    </>
  );
}

export default App;
```

### 注意事项

与文本输入框一样，初始 state 应设为空字符串 `''`。否则，从非受控切换为受控时可能触发边界问题。

```jsx
// 🚫 Incorrect:
const [email, setEmail] = React.useState();

// ✅ Correct:
const [email, setEmail] = React.useState('');
```

## 单选按钮

单选按钮的处理方式有所不同。要让 React 控制单选按钮，需要把 `checked` 属性设为布尔值，表示它当前是否被选中。

如果只想设置**初始**选中状态，而不把它变成受控输入，可以使用 `defaultChecked`。

### 最小受控示例

```jsx
import React from 'react';

function App() {
  const [hasAgreed, setHasAgreed] = React.useState();

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <fieldset>
          <legend>
            Do you agree?
          </legend>

          <input
            type="radio"
            name="agreed-to-terms"
            id="agree-yes"
            value="yes"
            checked={hasAgreed === "yes"}
            onChange={event => {
              setHasAgreed(event.target.value)
            }}
          />
          <label htmlFor="agree-yes">
            Yes
          </label>
          <br />

          <input
            type="radio"
            name="agreed-to-terms"
            id="agree-no"
            value="no"
            checked={hasAgreed === "no"}
            onChange={event => {
              setHasAgreed(event.target.value)
            }}
          />
          <label htmlFor="agree-no">
            No
          </label>
        </fieldset>
      </form>

      <p>
        <strong>Has agreed:</strong>
        {hasAgreed || "undefined"}
      </p>
    </>
  );
}

export default App;
```

单选按钮需要记住的属性很多，下面集中列出：

| 属性 | 类型 | 作用 |
| --- | --- | --- |
| `id` | 字符串 | 当前单选按钮在页面中的全局唯一标识，用于改善无障碍性和可用性。 |
| `name` | 字符串 | 把一组单选按钮关联起来，确保同一时间只能选中一个。组内所有按钮必须使用相同的值。 |
| `value` | 字符串 | 指定这个单选按钮代表的选项。选中它时，应用会捕获并保存这个值。 |
| `checked` | 布尔值 | 控制按钮是否选中。**传入布尔值后，React 会把它视为受控输入。** |
| `onChange` | 函数 | 用户改变所选项时调用。我们在这个函数中更新 state。 |

### 迭代生成受控单选按钮

单选按钮需要的属性很多，因此经常适合通过迭代生成。这样只需编写一次 JSX。

如果选项本身是动态数据，例如从服务器获取，这种方式也是必需的。

下面是一个示例：

```jsx
import React from 'react';

function App() {
  const [
    language,
    setLanguage
  ] = React.useState('english');

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <fieldset>
          <legend>
            Select language:
          </legend>

          {VALID_LANGUAGES.map(option => (
            <div key={option}>
              <input
                type="radio"
                name="current-language"
                id={option}
                value={option}
                checked={option === language}
                onChange={event => {
                  setLanguage(event.target.value);
                }}
              />
              <label htmlFor={option}>
                {option}
              </label>
            </div>
          ))}
        </fieldset>
      </form>

      <p>
        <strong>Selected language:</strong>
        {language || "undefined"}
      </p>
    </>
  );
}

const VALID_LANGUAGES = [
  'mandarin',
  'spanish',
  'english',
  'hindi',
  'arabic',
  'portuguese',
];

export default App;
```

### 注意事项

通过迭代动态创建单选按钮时，不要意外复用 state 变量的名称。

**避免下面的写法：**

```jsx
const [language, setLanguage] = React.useState();

return VALID_LANGUAGES.map((language) => (
  <input
    type="radio"
    name="current-language"
    id={language}
    value={language}
    checked={language === language}
    onChange={event => {
      setLanguage(event.target.value);
    }}
  />
));
```

在 `.map()` 中，回调参数被命名为 `language`，但这个名称已经被 state 变量占用了。

这种现象称为“变量遮蔽”：内层参数覆盖了外层同名变量，使代码无法再访问外层的 `language`。而我们恰恰需要外层 state，才能正确设置 `checked` 属性。

因此，遍历候选项时，可以统一使用 `option` 这样的通用名称：

```jsx
VALID_LANGUAGES.map(option => (
  <input
    type="radio"
    name="current-language"
    id={option}
    value={option}
    checked={option === language}
    onChange={event => {
      setLanguage(event.target.value);
    }}
  />
))
```

## 复选框

与单选按钮一样，复选框也使用 `checked` 属性创建受控元素。它应当是布尔值，表示复选框当前是否选中。

如果只想设置初始值，而不把复选框变成受控输入，可以使用 `defaultChecked`。

处理方式会根据单个复选框和一组复选框而有所不同，下面分别介绍。

### 单个复选框示例

```jsx
import React from 'react';

function App() {
  const [optIn, setOptIn] = React.useState(false);

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <input
          type="checkbox"
          id="opt-in-checkbox"
          checked={optIn}
          onChange={event => {
            setOptIn(event.target.checked);
          }}
        />
        <label htmlFor="opt-in-checkbox">
          <strong>Yes,</strong> I would like to join the newsletter.
        </label>
      </form>
      <p>
        <strong>Opt in:</strong> {optIn.toString()}
      </p>
    </>
  );
}

export default App;
```

这里使用布尔状态变量 `optIn` 作为 `checked` 的值。`optIn` 为 `true` 时，复选框处于选中状态；否则处于未选中状态。

需要控制**多个**复选框时，情况会更复杂。

### 多个复选框示例

实现方法有很多，作者偏好使用类似映射表的对象：

```jsx
import React from 'react';

const initialToppings = {
  anchovies: false,
  chicken: false,
  tomatoes: false,
}

function App() {
  const [
    pizzaToppings,
    setPizzaToppings
  ] = React.useState(initialToppings);

  // Get a list of all toppings.
  // ['anchovies', 'chicken', 'tomatoes'];
  const toppingsList = Object.keys(initialToppings);

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <fieldset>
          <legend>
            Select toppings:
          </legend>

          {/*
            Iterate over those toppings, and
            create a checkbox for each one:
          */}
          {toppingsList.map(option => (
            <div key={option}>
              <input
                type="checkbox"
                id={option}
                value={option}
                checked={pizzaToppings[option] === true}
                onChange={event => {
                  setPizzaToppings({
                    ...pizzaToppings,
                    [option]: event.target.checked,
                  })
                }}
              />
              <label htmlFor={option}>
                {option}
              </label>
            </div>
          ))}
        </fieldset>
      </form>
      <p>
        <strong>Stored state:</strong>
      </p>
      <p className="output">
        {JSON.stringify(pizzaToppings, null, 2)}
      </p>
    </>
  );
}

export default App;
```

对于单选按钮，只需用一个字符串保存所选项的 `value`。但一组**复选框**允许用户同时选择多个选项，因此需要保存更多数据。

这里用下面的对象表示状态：

```js
const initialToppings = {
  anchovies: false,
  chicken: false,
  tomatoes: false,
}
```

在 JSX 中，我们遍历对象的键，为每个键渲染一个复选框。迭代过程中，代码查找当前选项是否已选中，再用该布尔值设置 `checked`。

同时，传给 `onChange` 的函数会更新对应复选框的值。React state 必须以不可变方式更新，因此代码创建一个几乎相同的新对象，只把当前选项改成事件提供的最新布尔值。这里使用了 [spread 展开语法 👀](../12_javascript_primer/15_rest_spread.md)。

下面汇总每个属性的用途：

| 属性 | 类型 | 作用 |
| --- | --- | --- |
| `id` | 字符串 | 当前复选框在页面中的全局唯一标识，用于改善无障碍性和可用性。 |
| `value` | 字符串 | 指定这个复选框所代表的选项。 |
| `checked` | 布尔值 | 控制复选框是否选中。 |
| `onChange` | 函数 | 用户选中或取消选中复选框时调用。我们在这个函数中更新 state。 |

与单选按钮一样，也可以指定 `name`，不过使用受控输入时并非绝对必要。

如果这部分不够熟悉，可以复习[复杂状态课程](../02_state/17_complex_state.md)。

## 下拉选择框

要创建受控 `<select>`，需要使用 `value` 属性，并通过 `onChange` 处理函数更新这个值。实际上，它的工作方式与文本输入框完全相同。

对于**非受控** `<select>`，可以使用 `defaultValue` 设置初始值。

受控下拉选择框的完整写法如下：

```jsx
import React from 'react';

function App() {
  const [age, setAge] = React.useState('0-18');

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label htmlFor="age-select">
          How old are you?
        </label>

        <select
          id="age-select"
          value={age}
          onChange={event => {
            setAge(event.target.value)
          }}
        >
          <option value="0-18">
            18 and under
          </option>
          <option value="19-39">
            19 to 39
          </option>
          <option value="40-64">
            40 to 64
          </option>
          <option value="65-infinity">
            65 and over
          </option>
        </select>
      </form>

      <p>
        <strong>Selected value:</strong>
        {age}
      </p>
    </>
  );
}

export default App;
```

在 React 中，`<select>` 的接口变化可能比其他标签都大。在原生 HTML/JavaScript 中，需要找到相应的 `<option>` 子元素并切换它的 `selected` 属性；使用 React 受控 `<select>` 时不需要这样做。

### 注意事项

与文本输入框类似，state 应初始化为有效值，也就是与某个选项的值匹配：

```jsx
// This initial value:
const [age, setAge] = React.useState("0-18");

// Must match one of the options:
<select>
  <option
    value="0-18"
  >
    18 and under
  </option>
</select>
```

这里存在一个容易踩中的陷阱：只要出现一个小拼写错误，就可能遇到非常难以理解的 Bug。

为了避免这个问题，可以使用单一数据源动态生成 `<option>`：

```jsx
import React from 'react';

// The source of truth!
const OPTIONS = [
  {
    label: '18 and under',
    value: '0-18'
  },
  {
    label: '19 to 39',
    value: '19-39'
  },
  {
    label: '40 to 64',
    value: '40-64'
  },
  {
    label: '65 and over',
    value: '65-infinity'
  },
];

function App() {
  // Grab the first option from the array.
  // Set its value into state:
  const [age, setAge] = React.useState(OPTIONS[0].value);

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label htmlFor="age-select">
          How old are you?
        </label>

        <select
          id="age-select"
          value={age}
          onChange={event => {
            setAge(event.target.value)
          }}
        >
          {/*
            Iterate over that array, to create
            the <option> tags dynamically:
          */}
          {OPTIONS.map(option => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      </form>

      <p>
        <strong>Selected value:</strong>
        {age}
      </p>
    </>
  );
}

export default App;
```

## 特殊输入控件

`<input>` HTML 标签可以具有许多不同形式。根据 `type` 属性，它可以是文本输入框、密码输入框、复选框、单选按钮等。

MDN 列出了 `type` 属性的 [22 个有效值](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#input_types)。其中一些输入控件具有独特的外观：

- 滑块：`type="range"`
- 日期选择器：`type="date"`
- 颜色选择器：`type="color"`

**好消息是，它们都遵循与文本输入框相同的模式。** 使用 `value` 把输入控件锁定到 state 的值，再使用 `onChange` 在用户编辑时更新该值。

下面是 `<input type="range">` 的示例：

```jsx
import React from 'react';

function App() {
  const [volume, setVolume] = React.useState(50);

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label htmlFor="volume-slider">
          Audio volume:
        </label>
        <input
          type="range"
          id="volume-slider"
          min={0}
          max={100}
          value={volume}
          onChange={event => {
            setVolume(event.target.value);
          }}
        />
      </form>

      <p>
        <strong>Current value:</strong>
        {volume}
      </p>
    </>
  );
}

export default App;
```
