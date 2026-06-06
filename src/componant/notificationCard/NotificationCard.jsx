import React from 'react';
import { HiOutlineFire } from "react-icons/hi"; 
import { GoClock } from "react-icons/go";

function NotificationCard({ 
  title = "Fire Detected", 
  cameraName = "Front Door", 
  confidence = 95, 
  timeStamp = "2 hours ago" ,
  snapshot
}) {
  return (
    <div className="w-full max-w-lg p-4 bg-gray-50 flex justify-center items-center">
      <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-5 w-full relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-400 rounded-l-2xl"></div>

        <div className="shrink-0">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-500 border-2 border-red-100 shadow-inner">
            <HiOutlineFire size={32} strokeWidth={1.5} />
          </div>
        </div>

        <div className="flex-grow flex flex-col gap-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-950 truncate">
            {title}
          </h3>
          <p className="text-base font-medium text-gray-700 truncate">
            <span className="font-medium">Camera: </span>{cameraName}
          </p>
          <p className="text-base text-red-400 font-normal">
            AI Confidence: {confidence}%
          </p>
          <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-1.5 pt-1 border-t border-gray-100">
            <GoClock className="shrink-0" size={16} />
            <span className="truncate">{timeStamp}</span>
          </div>
        </div>

        <div className="shrink-0 self-center">
          <div className="w-24 h-24 rounded-2xl bg-gray-100 border border-gray-200">
            <img src={`https://sentra.runasp.net${snapshot}`} alt="Incident" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default NotificationCard;