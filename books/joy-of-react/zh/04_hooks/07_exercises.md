# 练习

## 控制媒体播放倍速

`VideoPlayer` 组件渲染一个 HTML `<video>` 元素和倍速选择框。选择框能够显示新选项，但初始实现没有把这个值写入真实媒体元素，因此播放速度不会变化。

原生 JavaScript 可以通过 DOM 节点的 `playbackRate` 属性设置倍速：

```js
const videoElement = document.querySelector('#some-video');
videoElement.playbackRate = 2; // Play at 2x speed
```

在 React 中，不要使用全局选择器查找组件内部节点。请用 `useRef` 保存当前 `<video>` 节点，并在选择变化时更新它。

**验收条件：**

- 用户更改“播放倍速”选项后，对应媒体按所选倍速播放。
- 使用 `useRef` 获取 `<video>` 元素。
- 把 `<select>` 的字符串值转换成数字后，再赋给 `playbackRate`。

**解法：**

> 使用非受控选择框
>
> 选择框自己保存当前选项；React 只在 `onChange` 中读取值，并把它同步到媒体节点：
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
>             videoRef.current.playbackRate = Number(
>               event.currentTarget.value
>             );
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

> 受控与非受控选择框
>
> 上面的 `<select>` 是非受控元素：React 提供初始值，但之后由 DOM 保存当前选项。这里没有其他界面依赖倍速状态，因此不必为了它增加 state。
>
> 如果其他界面也需要读取或展示倍速，可以改为受控选择框：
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
>             const nextPlaybackRate = Number(
>               event.currentTarget.value
>             );
>             setPlaybackRate(nextPlaybackRate);
>             videoRef.current.playbackRate = nextPlaybackRate;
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
> 两种方案都需要命令式写入 DOM 属性。`playbackRate` 不是可以通过 `<video playbackRate={...}>` 持续同步的标准 HTML 属性，因此即使选择框受控，仍要通过 ref 更新媒体元素。
