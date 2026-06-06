import React from 'react'

function Navbar({title , page , text , handleShowModel}) {
  return (
     <div className={`header flex ${page === "home" ? "flex-row-reverse" :""} items-center justify-between w-full py-2 shadow rounded-xl mb-5 bg-white px-4 `}>
        
        {
            page === "home"
            ?
                 <button onClick={handleShowModel} className='bg-blue-600 hover:bg-blue-700 py-1.5 md:w-[300px] w-[170px] md:text-[18px] text-[14px] font-semibold rounded cursor-pointer'>+ Add Camera</button>
            :
            <span className='capitalize text-black md:text-2xl text-[14px] font-bold'>{title}</span>
        }

        <span className='text-gray-700'>{text}</span>
       
      </div>
  )
}

export default Navbar