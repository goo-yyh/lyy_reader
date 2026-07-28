# Exercises

## Video playback speed

The following `<VideoPlayer>` component includes a playback-speed control, but the control does not work yet.

For context, here's how we can affect the playback speed of a `<video>` element in vanilla JavaScript:

```js
const videoElement = document.querySelector('#some-video');
videoElement.playbackRate = 2; // Play at 2x speed
```

**Acceptance Criteria:**

- When the user changes the "Playback speed" control and then plays the corresponding video, that video should play at the selected speed.
- You should use the `useRef` hook to capture a ref to the `<video>` element.

**Solution:**

> Solution code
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

> Controlled vs. uncontrolled selects
>
> In my solution, I'm leaving the `<select>` tag “uncontrolled”, meaning that it isn't being driven by React state.
>
> I chose not to control it with React state because it isn't necessary in this case. I'm not using the `playbackRate` value anywhere in the UI, aside from the `<select>` itself.
>
> That said, there's certainly no *harm* in making it controlled! Here’s what that would look like:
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
> Frustratingly, we can't update the playback rate by setting the attribute (eg. `<video playbackRate={playbackRate}>`), and so there really isn’t much of a benefit to making it controlled.
