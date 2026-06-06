import React from 'react'

function ButtonHandler({title , handleFunction , background="red-500"}) {
  return (
    <button
    type="button"
        onClick={handleFunction}
        className={`w-full bg-${background} text-white py-2 rounded-lg mt-3 mb-2 cursor-pointer`}
      >
        {title}
      </button>
  )
}

export default ButtonHandler