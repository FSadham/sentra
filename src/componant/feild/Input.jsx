import { useState } from "react";
import PasswordStrength from "../../utils/PasswordStrength"
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
function FormInput({
  label,
  disabled,
  type = "text",
  register,
  name,
  error,
  placeholder,
  showprocess=false,
  password,
  icon,
  ...props
}) {
    const [showPassword , setShowPassword] = useState(false);
    let determineType = type === "password" && showPassword
  ? "text"
  : type;

  return (
    <div className="my-4">
      <label className="block mb-1.5 text-sm font-medium text-black">
        {label}
      </label>
      <div className="relative w-full h-[45px]">
        {icon && (
            <span className="text-gray-500 absolute left-2 top-1/2 -translate-y-1/2">
                {icon}
            </span>
            )}

        <input
            type={determineType}
            {...register(name)}
            {...props}
            placeholder={placeholder}
            disabled={disabled}
            className={`outline-0   bg-neutral-secondary-medium rounded-[10px] w-full h-full border-2 text-black text-sm rounded-base focus:ring-brand focus:border-blue-600 block  ps-8 pe-3 py-2.5 shadow-xs placeholder:text-body
            ${error ? "border-red-500" : "border-gray-300"}
            `}
        />
        {type === "password" && <span onClick={()=> setShowPassword((prev)=> !prev)} className="text-gray-500 absolute right-2 top-[50%] translate-y-[-50%] cursor-pointer text-[20px]">{showPassword === true ? <FaEyeSlash/> : <FaRegEye/>}</span> }
      </div>

      {error && (
  <p className="text-red-500 text-sm mt-1">
    {error.message}
  </p>
)}

{!error && showprocess && (
  <PasswordStrength password={password} />
)}

    </div>
  )
}

export default FormInput
