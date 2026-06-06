

import React, { useEffect, useRef } from 'react';
import { IoArrowBack, IoVideocamOutline, IoExpand, IoRefresh, IoWifi } from 'react-icons/io5';
import { HiOutlineCamera } from 'react-icons/hi2';

const CameraStreamView = ({ 
  urlStream = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8", 
  name = "Front Door", 
  location = "Main Entrance" 
}) => {
  const rtspUrl = "rtsp://192.168.1.100:554/stream";

  const videoRef = useRef(null);

  useEffect(() => {
    let isMounted = true; // لمنع محاولة التشغيل لو المكون اتشال

    const playVideo = async () => {
      if (videoRef.current && urlStream) {
        try {
          // ننتظر قليلاً للتأكد من استقرار المكون
          await videoRef.current.play();
        } catch (err) {
          console.log("Autoplay blocked or interrupted:", err);
        }
      }
    };

    if (isMounted) {
      playVideo();
    }

    return () => { isMounted = false; }; // Cleanup
  }, [urlStream]);

  return (
    <div className="flex flex-col h-[90vh] bg-[#0f172a] text-white font-sans p-6 max-w-md mx-auto shadow-2xl rounded-2xl border border-gray-800 overflow-hidden">
      
      {/* Header Section */}
      <div className="flex justify-between items-start mb-8">
        <div className="space-y-4">
          <button className="flex items-center text-gray-400 hover:text-white transition-colors">
            <IoArrowBack size={20} className="mr-2" />
            <span className="text-lg">Back</span> {/* تأكد من كتابة span صح هنا */}
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
            <p className="text-gray-400 text-xs mt-1">{location}</p>
          </div>
        </div>
        
        <div className="bg-green-500/10 px-3 py-1.5 rounded-full flex items-center border border-green-500/30">
          <IoWifi size={14} className="text-green-500 mr-2" />
          <span className="text-green-500 text-[10px] font-bold uppercase">Online</span>
        </div>
      </div>

      {/* Video Stream Area */}
      {
            !urlStream ?
            (
                <div className="flex-grow flex flex-col items-center justify-center">
        <div className="relative group">
          {/* Outer Circle Decoration */}
          <div className="absolute -inset-6 border border-gray-700/30 rounded-full animate-pulse"></div>
          
          {/* Main Circle Icon */}
          <div className="w-44 h-44 rounded-full border-2 border-gray-700 flex items-center justify-center bg-slate-900/40 backdrop-blur-md group-hover:border-blue-500/50 transition-all duration-500 shadow-inner">
            <HiOutlineCamera size={70} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
          </div>
        </div>

        <div className="mt-10 text-center">
          <h2 className="text-xl font-medium mb-2 tracking-wide">Live Stream</h2>
          <div className="bg-black/40 px-4 py-2 rounded-lg border border-gray-800/50">
            <code className="text-gray-500 text-[10px] sm:text-xs break-all font-mono">
              {rtspUrl}
            </code>
          </div>
        </div>
                </div>
            )
            :
            (
      <div className="flex-grow flex items-center justify-center bg-black/20 rounded-3xl mb-8 relative border border-white/5">
        <video
          ref={videoRef}
          src={urlStream}
          className="w-full h-full object-cover rounded-2xl"
          muted
          playsInline
          autoPlay
          controls
        />
      </div>
            )
}
      {/* Bottom Controls */}
      <div className="grid grid-cols-3 gap-4 pb-4">
        <ControlButton icon={<IoVideocamOutline size={24} />} label="Screenshot" />
        <ControlButton icon={<IoExpand size={22} />} label="Fullscreen" />
        <ControlButton icon={<IoRefresh size={24} />} label="Refresh" onClick={() => window.location.reload()} />
      </div>

    </div>
  );
};

const ControlButton = ({ icon, label, onClick }) => (
  <div className="flex flex-col items-center space-y-2">
    <button 
      onClick={onClick}
      className="w-full aspect-square max-w-[60px] rounded-full bg-gray-800/60 border border-gray-700/50 flex items-center justify-center hover:bg-gray-700 transition-all active:scale-90 shadow-lg"
    >
      <span className="text-gray-300">{icon}</span>
    </button>
    <span className="text-[10px] text-gray-500 font-medium uppercase tracking-tighter">{label}</span>
  </div>
);

export default CameraStreamView;












