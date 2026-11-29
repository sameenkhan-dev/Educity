import React from 'react'
import './Videoplayer.css'
import video from '../../assets/collage-video.mp4'

const Videoplayer = ({playState, setPlayState}) => {

  return (
    <div className={`video-player ${playState ? '' : 'hide'}`}>
        <video src={video} autoPlay muted controls ></video>
           <button onClick={() => setPlayState(false)}>
        X
      </button>
    </div>
  )
}

export default Videoplayer