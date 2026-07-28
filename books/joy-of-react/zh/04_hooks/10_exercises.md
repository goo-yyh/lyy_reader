# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.02-initial-effect-exercises

好,我们开始练习吧 `useEffect`!

## 登录特定值

下面,我们有一个注册表 与几个 React 状态变量。

我们的目标是增加一个 `console.log` 那个火 *only when the value of “email” changes.* 当我们编辑这个字段时,我们应该看到用户的电子邮件登录在控制台上.

**Acceptance Criteria:**

- 当用户更改“电子邮件”状态变量的值时,新值应登录到控制台。
- 当用户更改另一个字段(例如他们的城市或邮政编码)时,任何内容都不应登录.
- 伐木应在某种效果范围内进行,而不是在
  
  更改时
  
  事件处理器。

**Stretch Goal:**

- 更新代码
  
  名称
  
  更改时也会登录。

**Solution:**

> 视频跳过 。

> 解决方案代码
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

> 这里有什么最佳做法?
>
> 有几个学生问我们是否应该 *really* 正在使用 `useEffect` 在这里。 不如把日志添加到事件处理器上?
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
> 这里有微妙的语义差异. 这取决于我们是否在乎 *specifically* 关于此输入中的用户编辑文本, 或者如果我们想要更广泛地跟踪状态变量。
>

>
> 在这种特殊情况下,它也一样, 因为只有一个地方,我们正在改变 `name` 状态变量。 但假设状态变量可以在 *multiple* 地方,就像我们 [“Counter 2.0” exercise](https://courses.joshwcomeau.com/joy-of-react/02-state/03.04-use-state-exercises#counter-twozero-2).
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
> 在这种情况下,我显然更喜欢使用效果。 它更“防弹”。 我不必担心忘记在一个地方做, 我可以相信副作用总是会发射 `count` 不管触发器是什么 都会改变
>
> 现在,当我们只有一个触发器, 就像我们在这 `SignupForm` 练习,我诚实地认为任何方法都是好的。 如果你强迫我选择,我仍然会这样做 效果是,因为它防止任何未来的更改 代码,在哪里 `name` *might* 换个地方
>
> 我应当指出,我这里的偏好不同于“正式”建议。 那个 [React docs](https://react.dev/learn/you-might-not-need-an-effect#sending-a-post-request) 鼓励您在事件处理器内放置类似的东西 。 我个人不觉得有什么不对 用这样的效果, 所以我会说,你应该做 任何对你最有意义的!
