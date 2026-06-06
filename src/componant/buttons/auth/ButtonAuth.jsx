import React from 'react'

function ButtonAuth({title , disabled}) {
  return (
    <button
        disabled={disabled}
        type="submit"
        className={`${disabled === true ? "bg-gray-500" : "bg-blue-600 cursor-pointer"} w-full  text-white py-2 rounded-lg mt-3 mb-2`}
      >
        {title}
      </button>
  )
}

export default ButtonAuth