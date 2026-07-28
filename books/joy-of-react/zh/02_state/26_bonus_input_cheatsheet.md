# 奖励:输入计费表

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet

## (备选课程)

网络上有许多不同的形式控制,很难准确记住每个都使用哪个属性.

这个教训是一个附录,详细说明如何使用最常见的形式输入.

**I suggest bookmarking this lesson.** 每当你造一个表格,我希望这个课能唤起你的记忆!

## 文本输入

对于受控文本输入,我们将 React 状态到 `value` 属性。 我们可以设定初始值 *uncontrolled* 文本输入 `defaultValue`.

以下是如何使用受控文本输入 :

### 抓到他们了

在使用受控文本输入时, 请确定使用空字符串( W)`''`)作为初始状态. 否则,你冒着陷入边缘的险种 由无控制的翻转而来

```jsx
// 🚫 Incorrect:
const [email, setEmail] = React.useState();

// ✅ Correct:
const [email, setEmail] = React.useState('');
```

欲了解更多为何有必要,请查看 [“Data Binding” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/04.01-data-binding#controlled-vs-uncontrolled-inputs).

### 文本输入变体

除了纯文本输入之外,我们可以从不同的“格式”文本输入中选取电子邮件地址、电话号码和密码等内容。

**Here's the good news:** 就数据绑定而言,这些变体都以同样的方式发挥作用。

例如,我们如何捆绑 `password` 输入 :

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

除文本输入变体外, `<input>` 标记还可以将形状转换成完全独立的形式控制。 以后我们再谈 [radio buttons](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet#radio-buttons), [checkboxes](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet#checkboxes),以及 [specialty inputs](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet#specialty-inputs) 像滑轮和采色器。

## 文本区域

内 React, `<textarea>` 元素的工作与文本输入完全相同。 我们准备好了 `value` 把它绑起来 React 状态,和 `defaultValue` 设置初始值 *uncontrolled* 组件。

以下是如何使用受控文本区:

```html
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

### 抓到他们了

和文本输入一样,请确定使用空字符串(`''`)作为初始状态. 否则,你冒着陷入边缘的险种 由无控制的翻转而来

```jsx
// 🚫 Incorrect:
const [email, setEmail] = React.useState();

// ✅ Correct:
const [email, setEmail] = React.useState('');
```

## 无线电按钮

在无线电按钮上 事情有点不一样 窃听一个无线电按钮 这样它就会被控制 React我们需要设置 `checked` 属性为布尔值。 它指定了无线电按钮目前是否被勾选 。

那个 `defaultChecked` 属性可用于设置 *initial* 值而不使其成为一个可控输入。

### 最小控制示例

```html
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

关于无线电按钮,有 *lots* 要记住的属性。 以下是一张表格,总结如下:

| 属性 | 类型 | 解释 |
| --- | --- | --- |
| `id` | 字符串 | 这个无线电按钮具有全球独一无二的标识符,用来改善无障碍性和可用性. |
| `name` | 字符串 | 将一组无线电按钮组合在一起,这样每次只能选择一个. 组内所有无线电按钮的数值一定相同. |
| `value` | 字符串 | 指定该无线电按钮所代表的“东西”。 如果选中此选项, 将会捕获/ 存储此选项 。 |
| `checked` | 布尔 | 控制是否检查了无线电按钮 。 **By passing a boolean value, React will make this a “controlled” input.** |
| `onChange` | 函数 | 与其他窗体控件一样,当用户更改所选选项时,此功能会被引用. 我们利用这个功能来更新我们的状态. |

### 迭代控制实例

因为无线电按钮有这么多的 dang 属性, 它经常帮助它们迭代生成; 这样,我们只需要写 JSX 一次! 一次吗?

当选项本身是动态时(例如从服务器获取),也需要这样做。

以下是一个例子:

```html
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

### 抓到他们了

在使用迭代来动态创建无线电按钮时,我们需要注意不要意外地“重新使用”我们状态变量所使用的变量名称。

**Avoid doing this:**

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

在我们 `.map()` 呼叫,我们正在命名地图参数 `language`, **but that name is already taken!** 我们的状态变量是 *also* 调用 `language`.

这被称为“阴影”,它实质上意味着我们失去了进入外部的通道。 `language` 数值。 这是一个问题,因为我们需要它来准确设定 `checked` 属性!

因此,我喜欢使用通用 `option` 浏览可能选项时的名称 :

```jsx
VALID_LANGUAGES.map(option => {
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
})
```

## 复选框

就像无线电按钮一样 `checked` 属性用于创建受控元素。 它应该是一个布尔值,指定复选框是否被当前选中 。

那个 `defaultChecked` 属性可以用来设定初始值,而不让它成为可控输入。

与复选框,方法不同 取决于我们是否与一个 *single* 复选框或一个 *group* 复选框。 依次各观.

### 单复选框示例

```html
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

我们存储一个布尔状态变量, `optIn`,并设定为 `checked` 数值。 何时 `optIn` 选中的复选框。 否则,该复选框将被解密.

需要开车的时候 事情会变得更狡猾 *multiple* 复选框。

### 多个复选框示例

有几种方法可以做到这一点,但我最喜欢的是使用类似地图的物体. 以下是一个例子:

```html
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
  // ['anchovies', 'chicken', 'tomato'];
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

有了无线电按钮,我们就能把所有我们需要知道的东西都装进一个单一的字符串: `value` 选项。 但当我们有一群 *checkboxes*,我们需要存储更多数据,因为用户可以选择多个选项。

这就是我选择代表这个国家的方式:

```js
const initialToppings = {
  anchovies: false,
  chicken: false,
  tomatoes: false,
}
```

在那个 JSX,我们绘制此对象的密钥,并为每个对象制作一个复选框。 在迭代中,我们查看是否选中了这个特定选项,然后用它来控制复选框。 `checked` 属性。

我们也把一个职能传递给 `onChange` 这将翻转该复选框的值。 因为 React 状态需要不可改变, 我们通过创建一个近乎相同的新对象来解决, 选项在真/假之间翻转 。 我这样做是在 [“spread” syntax 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread).

以下是一个表格,显示每个属性的目的:

| 属性 | 类型 | 解释 |
| --- | --- | --- |
| `id` | 字符串 | 此复选框具有全球独有的标识符, 用于改善无障碍性和可用性 。 |
| `value` | 字符串 | 指定我们用这个复选框勾选的“东西”。 |
| `checked` | 布尔 | 控制复选框是否被选中 。 |
| `onChange` | 函数 | 与其他窗体控件一样,当用户勾选或取消勾选时,此函数会被引用. 我们利用这个功能来更新我们的状态. |

(我们也能够指定 `name`,和无线电按钮一样,虽然这在使用受控输入时并非绝对必要).

它可能有助于重新审视 [lessons on complex state](https://courses.joshwcomeau.com/joy-of-react/02-state/06-complex-state).

## 选择

要创建可控选择标签,我们使用 `value` 属性。 我们用 `onChange` 管理者。 实际上,它的工作就像一个文本输入!

对于 *uncontrolled* 选择标签,可以设置初始值 `defaultValue`.

以下是如何使用受控选择 :

```html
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

也许比其他标签还要多 `<select>` 已被修改为 React在一个香草中 HTML/JS 上下文,你需要伸手到下,切换 `selected` 适当的属性 `<option>` 孩子们 幸运的是,在使用受控的选中标记时不需要这样做 React.

### 抓到他们了

同文本输入一样,我们需要将状态初始化为有效的值. 这意味着我们状态变量的初始值必须匹配其中的一个选项:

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

这是条臭鱼 一个小字,我们冒着遇到一些 *very* 混乱的虫子。

为了避免这种潜在的脚枪,我宁愿生成 `<option>` 动态标记,使用单一的真理源 :

```html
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

## 专业投入

正如我们所看到的, `<input>` HTML 标记可以采取许多不同的形式。 取决于 `type` 属性,可以是文本输入,密码输入,复选框,无线电按钮......

事实上, MDN 列表 [22 different valid values](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#input_types) 联 合 国 `type` 属性。 其中一些是“特殊”的,具有独特的外观:

- 滑动器( 用
  
  类型=“范围”
  
  )
- 摘枣者(与
  
  类型=“日期”
  
  )
- 采色器( 带有
  
  类型=“颜色”
  
  )

**Fortunately, they all follow the same pattern as text inputs.** 我们用 `value` 将输入锁定为状态值,以及 `onChange` 以在编辑输入时更新该值。

举个例子 `<input type="range">`:

```html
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
