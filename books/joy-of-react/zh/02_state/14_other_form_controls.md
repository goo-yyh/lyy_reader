# 其他表单控件

除了前面一直使用的文本输入框，Web 平台还提供了许多其他表单控件，包括：

- 多行文本框
- 单选按钮
- 复选框
- 下拉选择框
- 范围滑块
- 颜色选择器

如果你曾在 React 之外使用这些控件，可能会惊讶甚至困惑于它们彼此之间的巨大差异。

例如，原生 HTML 的 `<textarea>` 会把当前值放在**子节点**中，而不是使用 `value` 属性：

```html
<textarea>
  This is the current value
</textarea>
```

再比如，原生 `<select>` 会在某个 `<option>` 子元素上添加 `selected` 属性，用来表示当前选中的值：

```html
<select>
  <option value="a">
    Option 1
  </option>
  <option value="b" selected>
    Option 2
  </option>
  <option value="c">
    Option 3
  </option>
</select>
```

**好消息是：** React 调整了许多表单控件的接口，让它们的行为更加一致。使用 React 处理表单时，不再需要记住这么多互不相同的规则。

大体而言，所有表单控件都遵循同一种模式：

1. 使用 `value` 锁定当前值；复选框和单选按钮则使用 `checked`。
2. 通过 `onChange` 事件监听器响应变化。

本课会介绍几个常见示例。本模块末尾还有一份[附加速查表](../02_state/26_bonus_input_cheatsheet.md)，可以快速查阅所有表单控件的用法。

> 术语说明
>
> 在 [“Data Binding” 课程](../02_state/12_data_binding.md)中，我们学习了“受控输入”。这里的 “input” 不仅指 `<input>` HTML 元素，还泛指 `<textarea>`、`<select>` 等**所有**表单控件。
>
> 实际上，本文提到“输入控件”时，通常是指任何能够接收用户输入的表单元素。如果专指 `<input>` 标签，则会明确称为“文本输入框”。

## select 标签

`<select>` 标签允许用户从一组预先定义的选项中选择一个值。

在 React 中，`<select>` 的用法几乎与文本输入框完全相同：同样使用 `value` 和 `onChange`。下面是一个示例：

```jsx
import React from 'react';

function App() {
  const [
    selectedOption,
    setSelectedOption
  ] = React.useState('red');

  return (
    <form>
      <fieldset>
        <legend>
          What is your favourite color?
        </legend>

        <select
          value={selectedOption}
          onChange={event => {
            setSelectedOption(event.target.value)
          }}
        >
          <option value="red">
            Red
          </option>
          <option value="green">
            Green
          </option>
          <option value="blue">
            Blue
          </option>
        </select>
      </fieldset>

      <p>
        Selected value:
        <br />
        {selectedOption}
      </p>
    </form>
  );
}

export default App;
```

设置 `value` prop 后，`<select>` 就成为受控组件，其选中项与 React 状态绑定。添加 `onChange` 事件监听器后，用户从列表中选择其他选项时，应用便能更新这份状态。

相比表单控件的原生用法，这是一项很大的改进。我们不再需要为某个 `<option>` 子元素单独添加 `selected` 属性，而是可以沿用熟悉且统一的受控输入模式。

## 单选按钮

单选按钮要稍微复杂一些。

从用途上看，它与 `<select>` 相同：都允许用户从一组选项中选择一个值。

难点在于，单选按钮组的状态分散在多个独立的 HTML 元素上。一个选择框只有一个 `<select>` 标签，而单选按钮组却包含多个 `<input type="radio">`。

构建受控单选按钮组时，需要逐一理解下面这些属性：

- `name`：浏览器需要知道哪些按钮属于同一组，才能在选中一个选项时取消其他选项。组内每个单选按钮都应使用相同的 `name`。
- `value`：每个单选按钮都有自己的值。选中该按钮后，这个值会写入 React 状态；它定义了该选项所代表的内容。
- `id`：与其他表单控件一样，`id` 用于把 `<label>` 与正确的输入控件关联起来，让用户点击标签时也能激活对应按钮。
- `checked`：这个 prop 把单个单选按钮与 React 状态绑定，使其成为受控值。它应当是布尔值：选中时为 `true`，未选中时为 `false`。同一时刻，组内只应有一个按钮的 `checked` 为 `true`。

虽然单选按钮组的代码看起来不同，但仍遵循相同的基本模式：使用 `onChange` 监听某个选项何时被选中，并在发生变化时更新 React 状态。

对大多数输入控件来说，我们把 React 状态绑定到 `value` prop。单选按钮组由多个按钮组成，没有唯一的 `value` prop 可以控制整个组，因此改为把每个按钮的 `checked` 状态与 React 状态绑定。

> 使用单选按钮还是 select？
>
> 单选按钮和 `<select>` 标签用途相同，都是让用户从一组候选项中选择一个值。那么，具体场景中应当选择哪一种？
>
> 这里没有硬性规则，但可以参考以下原则：
>
> - 如果选项很多，例如列出世界上所有国家，适合使用 `<select>`，把选项收纳起来，避免大量内容占满屏幕。
> - 如果希望用户在决定之前读完所有候选项，例如选择隐私控制方案，应使用单选按钮。人们通常会更认真地审视直接呈现的单选项。
> - 如果默认选项适合大多数用户，使用 `<select>` 可以让用户更顺畅地完成表单。
>
> 如果仍不确定某个场景适合哪种控件，可以阅读这篇文章：[7 Rules of Using Radio Buttons vs Drop-Down Menus](https://blog.prototypr.io/7-rules-of-using-radio-buttons-vs-drop-down-menus-fddf50d312d1)。

表单控件还有很多种，但 React 让它们大都遵循相同约定。如需完整参考，请查看模块末尾的[附加速查表](../02_state/26_bonus_input_cheatsheet.md)。
