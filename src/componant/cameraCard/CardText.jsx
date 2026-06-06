import React from 'react'

function CardText({name, location, lastActiveAt, streamURL, path="setting"}) {
  return (
    // أضفنا min-w-0 هنا لضمان عمل الـ truncate أو الـ break بشكل صحيح داخل الـ flex
    <div className="text flex flex-col justify-between h-full gap-1 min-w-0 flex-1">
        <span id="title" className="text-black font-[600] text-[16px] truncate">{name}</span>
        <span id="position" className="text-gray-500 font-[400] text-[14px] truncate">{location}</span>
        
        {/* استخدمنا break-all للـ URL عشان لو طويل ينزل سطر جديد بدل ما يخرج بره */}
        <span id="incident" className="text-gray-400 font-[400] text-[13px] break-all">
            {path === "home" ? `Last Incident: ${lastActiveAt}` : streamURL}
        </span>
    </div>
  )
}

export default CardText