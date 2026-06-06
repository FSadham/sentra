import React from 'react'
import CameraStreamView from '../../componant/camerastreamview/CameraStreamView'
import Navbar from '../../componant/common/Navbar'

function VideoCamera() {
  return (
      <>
    <div id="video-camera-page">
      <div className="content flex flex-wrap items-center gap-2">
          <CameraStreamView/>
      </div>
    </div>
     </>
  )
}

export default VideoCamera