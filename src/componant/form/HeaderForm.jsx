import React from 'react'

function HeaderForm({icon , title , text}) {
  return (
    <div id="header-form" className=" flex items-center  flex-col  w-full gap-1.5 mb-5">
        <span style={{borderRadius:"10px"}} id="iconspan" className="w-[60px] h-[60px] flex justify-center items-center bg-blue-600 text-white">{icon}</span>
        <span className="text-black">{title}</span>
        <span className="text-gray-600">{text}</span>
      </div>
  )
}

export default HeaderForm