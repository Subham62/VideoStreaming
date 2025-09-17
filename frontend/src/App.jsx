import './App.css'
import { useRef } from 'react'
import videojs from 'video.js'
import VideoPlayer from './VideoPlayer'

function App() {
  const playerRef = useRef(null);
  const videoLink = "http://localhost:8000/uploads/course/02b25717-9944-4fc4-94d3-0c2fee235245/index.m3u8";

  const videoPlayerOption = {
    controls: true,
    responsive: true,
    fluid: true,
    sources: [
      {
        src: videoLink,
        type: "application/x-mpegURL"
      }
    ]
  }

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    // you can handle player events here , for example:
    player.on("waiting", () => {
      videojs.log("player is waiting");
    });

    player.on("dispose", () => {
      videojs.log("player will dispose");
    });
  };

  return (
    <>
      <div>
        <h1>Video player</h1>
      </div>
      <VideoPlayer options={videoPlayerOption} onReady={handlePlayerReady}/>
    </>
  )
}

export default App
