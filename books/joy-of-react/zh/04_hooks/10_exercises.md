# 练习

## 只同步指定状态

注册表单包含 `name`、`email`、城市和邮政编码等多个状态。请添加一段 Effect，只在首次提交后以及 `email` 变化后的提交中记录邮箱，而不要因为其他字段变化而运行。

需要注意，带依赖数组的 Effect 仍会在组件首次挂载后执行一次。因此，即使用户尚未编辑邮箱，控制台也会先记录初始值。这个练习的重点是让后续执行只由目标依赖触发。

**验收条件：**

- 首次挂载后记录一次 `email` 的初始值。
- `email` 每次变化后记录新值。
- 单独修改城市或邮政编码时，不新增邮箱日志。
- 同步逻辑写在 Effect 中，不放进输入框的 `onChange`。

**进阶目标：**

- `name` 变化时也记录最新姓名。

## 解法

> 方案一：一个 Effect 处理同一项同步
>
> 如果姓名和邮箱共同组成一条日志，可以让一个 Effect 同时依赖两者：
>
> ```jsx
> React.useEffect(() => {
>   console.log({ name, email });
> }, [name, email]);
> ```
>
> 只要其中任意一个值变化，这条 Effect 就会运行，并记录两者在当前渲染中的值。

> 方案二：两个独立 Effect
>
> 如果姓名与邮箱代表两项彼此独立的同步职责，应拆成两个 Effect：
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
>
> 拆分标准不是“依赖越少越好”，而是每段 Effect 是否负责一个能够独立开始、停止和重新同步的外部过程。

## 应该使用 Effect 还是事件处理函数

如果只想记录“用户编辑了姓名输入框”这个具体动作，日志应靠近动作本身：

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

事件处理函数表达的是“因为用户做了这件事，所以执行副作用”。它不会因为代码从其他来源恢复草稿、接收服务器数据或重置状态而自动记录一次“编辑”。

如果真正的需求是“无论由什么来源造成，只要 `count` 变化，就把外部系统同步到新值”，Effect 更合适。否则，每个更新入口都要重复同步：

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

前面的 Counter 2.0 练习就包含多个状态更新入口。

判断时不要只看“现在有几个 setter 调用位置”，而要看副作用的业务原因：

- 用户动作本身是原因：放进事件处理函数。
- 组件当前出现在屏幕上，或某个状态必须与外部系统一致：使用 Effect。

React 官方的 [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect#sending-a-post-request)也建议把由特定交互导致的请求或操作保留在事件处理函数中，避免状态变化间接制造错误的因果关系。
