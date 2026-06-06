import { useForm } from "react-hook-form"
import { AiOutlineMail , AiOutlineArrowLeft} from "react-icons/ai";
import { Link, useNavigate } from "react-router";
function ForgetPasswordForm() {
    const navigate = useNavigate();
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const onSubmit= (data) => {
    navigate("/reset-password")
  }
  return (
    
<form  style={{borderRadius:"10px"}} className="w-[400px] bg-white shadow p-3.5" onSubmit={handleSubmit(onSubmit)}>
    <Link to="/login" className="text-gray-500 flex items-center gap-2 mb-6 font-semibold"><AiOutlineArrowLeft/> Back</Link>
  <div id="header-form" className=" flex items-center  flex-col  w-full gap-3 mb-6">
    <span style={{borderRadius:"10px"}} id="iconspan" className="w-[60px] h-[60px] flex justify-center items-center bg-blue-200 text-blue-600"><AiOutlineMail className="text-4xl"/></span>
    <span className="text-black">Forgot Password?</span>
    <span className="text-gray-600 text-center text-[14px]">Enter your email address and we'll send you a code to reset your password</span>
  </div>
  
  <div className="mb-6">
    <label for="email" className="block mb-3 text-sm font-medium text-black">Email</label>
    <input style={{borderRadius:"10px"}} {...register("email")} type="email" id="email" className=" outline-0  bg-neutral-secondary-medium border-gray-300 border-2 text-black text-sm rounded-base focus:ring-brand focus:border-blue-600 block w-full px-3 py-3.5 shadow-xs placeholder:text-body" placeholder="Enter Your Email" required />
  </div>
  <button style={{borderRadius:"10px"}} type="submit" className="outline-none border-none py-2.5 w-full bg-blue-600 cursor-pointer hover:bg-blue-700 text-white mb-4">Send Reset Code</button>
  
</form>
  )
  
}

export default ForgetPasswordForm