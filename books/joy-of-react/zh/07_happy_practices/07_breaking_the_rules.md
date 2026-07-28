# 违反规则

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/03.02-breaking-the-rules

在“Wordle”克隆项目中,我们有一个 `gameStatus` 状态变量 :

```js
function Game() {
  // running | won | lost
  const [gameStatus, setGameStatus] = React.useState('running');
  const [guesses, setGuesses] = React.useState([]);
}
```

有几个学生意识到这个变数是可以衍生出来的! 我们可以完全用 `guesses`,使用这样的逻辑:

```js
let gameStatus;

// Have they correctly guessed the answer?
const hasCorrectGuess = guesses.some(guess => (
  guess === answer
));

if (hasCorrectGuess) {
  // If so, it means they've won!
  gameStatus = 'won';
} else if (guesses.length === 6) {
  // If they have submitted 6 guesses, and none
  // of them are correct, it means they've lost
  gameStatus = 'lost';
} else {
  // With no right answer and at least 1
  // guess remaining, the game continues!
  gameStatus = 'running';
}
```

我们一直遵循的黄金规则是 如果有什么 *can* 从国家衍生出来,它 *should* 由状态产生。 事实证明,我们可以从 `guesses` 状态变量 !

我不太喜欢这样

游戏的状态似乎与它自己的"事物"类似,形而上学. 感觉巧合的是,它可以从 `guesses` 以当前游戏功能为基础

我可以想象出游戏可以进化的很多方式,

- 我们也许想有一个内幕/欢迎屏幕。 最初的状态会像
  
  初始数据
  
  ,它会翻转到
  
  运行
  
  当他们点击启动按钮时。
- 在真实的Wordle游戏中,输入在提交猜测后会禁用一两秒钟,这样动画就可以运行. 这一点可以作为一个单独的地位加以实施(A/C.5/
  
  启示 - 猜测
  
  ).
- 如果我们在游戏中添加一个计时器,并想要整合"暂停"事物的能力. 我们需要一个新的状态,
  
  暂停
  
  .

当然,这些问题今天都不存在,我一般不主张“先发制人”解决问题! 如果/当游戏以其中一种方式演进时,我们总是可以重构事物.

但是,即使我们说游戏是100%完成的,我们永远不会添加任何这些功能...... 我会 *still* 选择保留 `gameStatus` 作为状态变量,而不是从 `guesses`.

在我的精神模型中, `gameStatus` 这是另一个问题。 我不认为这只是用户猜测的结果! 通过推导 `gameStatus` 从 `guesses`就好像我把这两件事联系起来 当它们应该独立的时候 我希望我的密码能反映我的心理模型

![Cute illustration of a blob labeled 'gameStatus' tied with a rope to an anchor labeled 'guesses'](../../images/07_happy_practices_07_01_cute_illustration_of_a_blob_labeled_gamestatus_tied_with_a_rope_to_an_anchor_lab.png)

**Ultimately, you might disagree, and that's totally valid.** 关于我们的心理模式,没有正确/错误的答案。 我并不想说服你 `gameStatus` 应该是它自己的状态变量。

最重要的外卖是 *it's OK to break the rules sometimes*.

正如我在介绍中提到的,没有“最佳做法”。 衍生状态是95%时间的好主意,但总会有例外! 所以知道这一点很重要 *why* 这些模式是存在的,而不是记起你并不真正理解和毫不怀疑地遵循的规则。

当然,要花点时间来发展对这些事物的深刻直觉。 当我在一个新兵营教书时,我会告诉学生们100%地遵循推荐的做法. 然而,随着你的经验增加,你将开始遇到“最佳做法”觉得你有点尴尬的情况。 在这样的情况下 你绝对应该做对的事!

> 嗯,也许一个微调...
>
> 想想这个,我想 *best* 方法会是这样的:
>
> ```js
> // running | over
> const [gameStatus, setGameStatus] = React.useState('running');
> const [guesses, setGuesses] = React.useState([]);
>
> const isVictorious =
>   gameStatus === 'over' && guesses.some((guess) => guess === answer);
> ```
>
> 在这个版本中, `gameStatus` 状态变量与用户胜败无关。 它只跟踪游戏是否运行. 一旦游戏结束,我们就能从中找出他们是否赢或输 `guesses` 数组;如果包含正确的答案,他们就赢了!
>
> 这对我来说是正确的: 我们把最低数量的东西储存在状态中, 同时仍然忠实于精神模型。 但实际上,我认为,在这个课程中讨论的任何方法都是好的。
