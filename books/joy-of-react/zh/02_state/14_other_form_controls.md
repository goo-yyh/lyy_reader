# 其他窗体控件

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/04.03-other-form-controls

除了我们迄今使用的文本输入之外,网络平台还提供 *lots* 额外的形式控制。 其中包括:

- 文本区域
- 无线电按钮
- 复选框
- 选择
- 范围
- 选色器

如果你用这些控制器工作过的话 React你可能感到惊讶或失望 因为他们彼此不同

例如,文本区域定义当前值 *as children*,而不是使用 `value` 道具 :

```html
<textarea>
  This is the current value
</textarea>
```

另一个例子是,选择标记使用一个 `selected` 在其中之一的道具 `<option>` 表示选定值的儿童:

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

**Here's the good news:** React 调整了许多这些表型控制,使它们的行为更加相似。 在形式控制上 混沌会少很多 React.

基本上,所有形式控制都遵循同样的模式:

1. 使用任意一种方式锁定当前值
  
  价值
  
  (大多数投入)或
  
  检查
  
  (用于复选框和无线电按钮).
2. 我们响应变化
  
  更改时
  
  事件听众。

在这个课中,我们要总结几个常见的例子. 你也会找到一个 [bonus cheatsheet](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet) 在这个模块的结尾,为所有形式控件提供快速的参考!

> 迅速澄清术语
>
> 在那个 [“Data Binding” lesson](https://courses.joshwcomeau.com/joy-of-react/02-state/04.01-data-binding)我们了解到“控制下的投入”。 词 *input* 本案不仅指 `<input>` HTML 元素,但是 *any* 窗体控件,包括 `<textarea>`, `<select>`,等编.
>
> 事实上,当我谈论“输入”时,你一般可以假设我指的是接受用户输入的任何形式元素。 如果我指的是 `<input>` 标记,我说“文字输入”。

## 选择标签

那个 `<select>` 标签允许用户从预定义选项列表中选择一个单一选项。 *

使用选中的标签工作时 React,它们的工作 几乎完全像文本输入。 我们用 `value` 和 `onChange`。这里有一个例子:

```html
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

通过设置 `value` prop,我们让它成为一个可控组件, 将选定的选项绑在我们的 React 状态。 当我们添加 `onChange` ,我们允许通过从列表中选择不同的选项来更改此状态。

老实说,这感觉就像一个 *huge* 与窗体控件的默认功能相比,我得到了改进。 我们不用大惊小怪的 `selected` 属性 `<option>` 孩子们;相反,我们使用我们所了解和热爱的相同模式。

## 无线电按钮

好吧,所以无线电按钮 有点狡猾。

从理论上讲,它们的目的与 `<select>` 标签;它们允许用户从一组选项中选择一个选项。

但最棘手的是 这个州被分割成多个独立 HTML 元素。 只有一个 `<select>` 标签,但有多个 `<input type="radio">` 按钮!

让我们先看看一个例子 控制无线电按钮组在 React:

哇,这是很多属性! 各各依次观察.

- 名称
  
  ——浏览器需要知道每个按钮是同一个组的一部分,这样勾选一个选项就能解勾其他选项. 这是通过
  
  名称
  
  螺旋桨。 一组中的每个无线电按钮应共享相同的
  
  名称
  
  .
- 价值
  
  ——每个无线电按钮都有自己的价值. 这个地产会被复制到我们这里 React 状态。 这是每个无线电按钮的定义 / 意思 。
- 编号
  
  与其他形式控制一样,需要这样做,以便
  
  <label>
  
  与正确的输入相关联,这样点击标签就可以将输入集中。
- 检查
  
  ——这是把给定的无线电按钮捆绑到我们身上的道具. React 状态,使其成为一个可控值。 它应设置为布尔值 :
  
  真实
  
  如果挂断了
  
  虚假
  
  如果不是的话。 只设置一个无线电按钮
  
  真实
  
  一次来

尽管它看起来相当不同,但它确实遵循了同样的粗略公式。 我们用一个 `onChange` 事件监听器,以在指定选项被选中时检测。 当它发生,我们更新 React 状态。

对于大多数其他投入, 我们约束 React 状态到 `value` 螺旋桨。 但在这种情况下,我们不 *have* 单人 `value` 因为有多个无线电按钮 因此,我们不得不 `checked`,用于控制组中每个按钮的已勾选/未勾选状态。 React 状态。

> 无线电按钮还是选择?
>
> 无线电按钮和 `<select>` 标记用于同样的目的:允许用户从可能选项列表中选择单一的值。 那么,在任何特定情况下,我们应该使用哪一种?
>

>
> 对于这些东西没有严格的规则,但这里有我遵循的一些准则:
>
> - 如果有许多选择,就像世界上每一个国家的列表,使用一个
>
>   <select>
>
>   ,这样我们就可以"停止"选择 而不是淹没屏幕的可能性。
> - 如果您想让用户在决定(例如选择适当的隐私控制)前阅读所有可能的选项,请使用无线电按钮. 人们往往会更认真地对待无线电按钮.
> - 如果为大多数用户推荐默认选项, a
>
>   <select>
>
>   输入可以帮助用户顺利通过窗体.
>
> 如果你仍然觉得有些不确定, [7 Rules of Using Radio Buttons vs Drop-Down Menus](https://blog.prototypr.io/7-rules-of-using-radio-buttons-vs-drop-down-menus-fddf50d312d1).

有很多其他形式控制,但是 React 做好工作,确保他们都遵守同样的公约。 完整参考,请查看 [bonus cheatsheet at the end of the module](https://courses.joshwcomeau.com/joy-of-react/02-state/11-bonus-cheatsheet)
