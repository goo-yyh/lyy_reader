# 解法与关键取舍

下面按五个练习梳理一种可行实现。先完成自己的版本，再用这些提示检查状态设计、组件职责与边界情况；变量名和组件拆分不必完全相同。

## 练习 1：GuessInput

> 提示
>
> 把受控输入框连接到表单。通过表单的 `onSubmit` 处理提交，让按钮、回车键与辅助技术都走同一条路径。

`GuessInput` 应当维护当前输入值。表单提交时，阻止浏览器默认刷新，把规范化后的猜测传给父组件，然后清空输入框。把逻辑放在 `form` 的 `onSubmit` 中，可以同时支持按钮、回车键和辅助技术。

> 为什么使用 `pattern`
>
> `minLength` 和 `maxLength` 能表达长度要求，却不能限制字符种类。可以用 `pattern` 明确要求恰好 5 个 ASCII 英文字母：
>
> ```jsx
> <input
>   required
>   minLength={5}
>   maxLength={5}
>   pattern="[a-zA-Z]{5}"
>   title="5 letter word"
> />
> ```
>
> `pattern` 使用[正则表达式语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)。`[a-zA-Z]` 表示一个英文字母，`{5}` 表示前面的模式必须恰好重复 5 次。`title` 会为格式错误时的浏览器提示补充说明。
>
> ![输入框中是“HIYA”，提示内容为“Please match the requested format: 5 letter word”](../../images/03_project_wordle_06_01_an_input_with_the_text_hiya_the_tooltip_says_please_match_the_requested_format_5.png)
>
> 保留 `required`、`minLength` 和 `maxLength` 可以显式表达各项约束，`pattern` 则同时覆盖字符种类和精确长度。校验由表单完成后，无须再用 `window.alert` 重复判断。

## 练习 2：记录猜测

> 提示
>
> `Game` 组件需要保存玩家已经提交的猜测。数组状态很适合表示有顺序的猜测历史。

每次提交时，创建包含旧猜测和新猜测的新数组，再交给状态 setter。不要对现有数组调用会原地修改它的方法。更新后的数组既决定历史列表，也能用来计算当前是第几次尝试。

## 练习 3：猜测格

> 提示
>
> 每一行固定包含 5 个字母格，棋盘固定包含 6 行。可以用项目提供的 `range` 工具生成这些固定位置。

建议把棋盘拆成结果列表、单行猜测和单个字母格三个层级。已提交的行显示字母，尚未使用的行显示空格。渲染列表时为每个稳定位置提供 key；在固定、不会重排的格子中使用索引是合理的。

## 练习 4：游戏判定

> 提示
>
> 判定工具会为每个字母返回状态。根据状态添加 CSS 类名，即可显示正确、错位或错误的颜色。

项目提供的判定函数应在渲染猜测行时使用。原始猜测是状态，字母状态则可以由“猜测 + 当前答案”计算得到。这样只保存真正独立、会变化的数据。

> 先判定再存入状态可以吗？
>
> 也可以在提交时先计算结果，再把判定后的结构存入状态：
>
> ```jsx
> function Game() {
>   const [guesses, setGuesses] = React.useState([]);
>
>   function handleSubmitGuess(tentativeGuess) {
>     const checkedGuess = checkGuess(tentativeGuess, answer);
>     setGuesses([...guesses, checkedGuess]);
>   }
>
>   return (
>     <>
>       <GuessResults guesses={guesses} />
>       <GuessInput handleSubmitGuess={handleSubmitGuess} />
>     </>
>   );
> }
> ```
>
> 对这个项目而言，这种方案能够工作。不过，更容易维护的默认策略是让状态保持最小，只保存原始猜测，并在渲染时派生判定结果。这样不会同时维护“原始值”和“计算结果”两份可能失去同步的数据。

> 直接导入答案可以吗？
>
> 如果答案是永远不变的模块常量，`Guess` 组件可以直接导入它，代码也会更短。但导入绑定不适合表示运行期间会变化的数据。
>
> “重新开始”功能需要替换答案；真实应用中的答案也可能异步来自服务器。此时答案必须进入状态或来自上层数据源，并通过 props 或 context 传给需要它的组件。因此，本练习直接导入并非错误，但通过 props 传递更能支持后续扩展。

## 练习 5：胜负状态

> 提示
>
> 可以派生一个 `status` 变量，取值为 `running`、`won` 或 `lost`。`running` 时不显示横幅，`won` 显示获胜信息，`lost` 显示失败信息。

若最后一次猜测等于答案，状态为 `won`；否则，当猜测数量达到 6 时为 `lost`；其余情况为 `running`。游戏结束后应禁用或移除输入区域，避免第七次提交。失败横幅应显示正确答案，获胜横幅可以显示尝试次数。

## 参考实现

下面几份核心代码构成完整数据流。`GuessInput` 只拥有尚未提交的文本：

```jsx
function GuessInput({ gameStatus, onSubmitGuess }) {
  const [tentativeGuess, setTentativeGuess] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onSubmitGuess(tentativeGuess);
    setTentativeGuess('');
  }

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        required
        disabled={gameStatus !== 'running'}
        minLength={5}
        maxLength={5}
        pattern="[a-zA-Z]{5}"
        title="5 letter word"
        value={tentativeGuess}
        onChange={(event) => {
          setTentativeGuess(event.target.value.toUpperCase());
        }}
      />
    </form>
  );
}
```

棋盘始终渲染六行。已提交的行通过 `checkGuess` 派生字母状态，未使用的行则渲染五个空格：

```jsx
function Cell({ letter, status }) {
  const className = status ? `cell ${status}` : 'cell';

  return (
    <span className={className} aria-hidden="true">
      {letter}
    </span>
  );
}

function Guess({ value, answer }) {
  const result = checkGuess(value, answer);
  const accessibleLabel = result
    ? result
        .map(({ letter, status }) => `${letter}: ${status}`)
        .join(', ')
    : 'Empty guess row';

  return (
    <p className="guess" aria-label={accessibleLabel}>
      {range(5).map((index) => (
        <Cell
          key={index}
          letter={result?.[index].letter}
          status={result?.[index].status}
        />
      ))}
    </p>
  );
}

function GuessResults({ guesses, answer }) {
  return (
    <div className="guess-results" aria-label="Guess results">
      {range(NUM_OF_GUESSES_ALLOWED).map((index) => (
        <Guess
          key={index}
          value={guesses[index]}
          answer={answer}
        />
      ))}
    </div>
  );
}
```

`Game` 拥有已提交猜测。胜负状态由现有数据派生，不需要通过第二个 setter 手动同步：

```jsx
const answer = sample(WORDS);

function Game() {
  const [guesses, setGuesses] = React.useState([]);

  const gameStatus =
    guesses.at(-1) === answer
      ? 'won'
      : guesses.length >= NUM_OF_GUESSES_ALLOWED
        ? 'lost'
        : 'running';

  function handleSubmitGuess(tentativeGuess) {
    if (gameStatus !== 'running') {
      return;
    }

    setGuesses((currentGuesses) => [
      ...currentGuesses,
      tentativeGuess,
    ]);
  }

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <GuessInput
        gameStatus={gameStatus}
        onSubmitGuess={handleSubmitGuess}
      />

      {gameStatus === 'won' && (
        <div className="happy banner" role="status">
          <p>
            <strong>Congratulations!</strong> Got it in{' '}
            <strong>
              {guesses.length === 1
                ? '1 guess'
                : `${guesses.length} guesses`}
            </strong>
            .
          </p>
        </div>
      )}

      {gameStatus === 'lost' && (
        <div className="sad banner" role="status">
          <p>
            Sorry, the correct answer is{' '}
            <strong>{answer}</strong>.
          </p>
        </div>
      )}
    </>
  );
}
```

判定工具处理重复字母时，必须先消耗完全匹配，再用答案中尚未使用的字母判断错位匹配。只用一轮 “答案是否包含这个字母” 会把重复字母计算过多。

完整代码可在 GitHub 的 [solution 分支比较页](https://github.com/joy-of-react/project-wordle/compare/solution)查看。阅读时重点比较数据流和职责，不要把文件结构差异误认为实现错误。

## 进阶目标

可以继续实现两个实用扩展：

1. 添加可见键盘，并根据已提交的猜测派生每个按键的状态。
2. 游戏结束后显示“重新开始”按钮。重新开始时应同时选择新答案并清空猜测，避免棋盘与胜负状态失去同步。
