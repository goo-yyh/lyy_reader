# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/04.01-ref-exercises

## 视频播放速度

在下面的沙箱里,我们有一个 `<VideoPlayer>` 组件,包括播放速度控制。 可惜这没用!

对于背景来说,这里我们如何影响回放速度 `<video>` 香草中的元素 JavaScript:

```js
const videoElement = document.querySelector('#some-video');
videoElement.playbackRate = 2; // Play at 2x speed
```

**Acceptance Criteria:**

- 当用户改变"播放速度"控制,然后播放相应的视频时,该视频应该以所选速度播放.
- 你应该用
  
  参考文献
  
  钩子捕捉回击到
  
  <video>
  
  键。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> function VideoPlayer({ src, caption }) {
>   const playbackRateSelectId = React.useId();
>
>   const videoRef = React.useRef(); // { current: <video> }
>
>   return (
>     <div className="video-player">
>       <figure>
>         <video ref={videoRef} controls src={src} />
>         <figcaption>{caption}</figcaption>
>       </figure>
>
>       <div className="actions">
>         <label htmlFor={playbackRateSelectId}>
>           Select playback speed:
>         </label>
>         <select
>           id={playbackRateSelectId}
>           defaultValue="1"
>           onChange={(event) => {
>             videoRef.current.playbackRate = event.target.value;
>           }}
>         >
>           <option value="0.5">0.5</option>
>           <option value="1">1</option>
>           <option value="1.25">1.25</option>
>           <option value="1.5">1.5</option>
>           <option value="2">2</option>
>           <option value="3">3</option>
>         </select>
>       </div>
>     </div>
>   );
> }
>
> export default VideoPlayer;
> ```

> 受控对无控选择
>
> 在我的解决办法中,我要离开 `<select>` 标记“ 不受控制” , 意思是它不是由 React 状态。
>
> 我选择不控制它 React 因为在这种情况下没有必要 我没有用 `playbackRate` 值在UI的任何地方,除此之外 `<select>` 它本身。
>
> 这么说,当然没有 *harm* 让它被控制! 情况如下:
>

>
> ```jsx
> function VideoPlayer({ src, caption }) {
>   const [playbackRate, setPlaybackRate] = React.useState(1);
>
>   const playbackRateSelectId = React.useId();
>   const videoRef = React.useRef();
>
>   return (
>     <div className="video-player">
>       <figure>
>         <video ref={videoRef} controls src={src} />
>         <figcaption>{caption}</figcaption>
>       </figure>
>
>       <div className="actions">
>         <label htmlFor={playbackRateSelectId}>
>           Select playback speed:
>         </label>
>         <select
>           id={playbackRateSelectId}
>           value={playbackRate}
>           onChange={(event) => {
>             setPlaybackRate(event.target.value);
>
>             videoRef.current.playbackRate =
>               event.target.value;
>           }}
>         >
>           <option value="0.5">0.5</option>
>           {/* Other options omitted for brevity */}
>         </select>
>       </div>
>     </div>
>   );
> }
> ```
>
> 令人沮丧的是,我们不能通过设置属性(如. `<video playbackRate={playbackRate}>`因此控制它并没有什么好处。
