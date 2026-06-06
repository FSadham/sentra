
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "../../../validation/auth/registerSchema"
import FormInput from "../../feild/Input"
import PasswordStrength from "../../../utils/PasswordStrength"
import { AiFillShopping } from "react-icons/ai";
import { Link, useNavigate } from "react-router"
import HeaderForm from "../HeaderForm"
import ButtonAuth from "../../buttons/auth/ButtonAuth"
import { AiOutlineMail } from "react-icons/ai";
import { AiOutlineUser } from "react-icons/ai";
import { RiLockPasswordLine } from "react-icons/ri";
import api from "../../../services/api"
import { showError, showSucess } from "../../../utils/toast"
import { useDispatch } from "react-redux"
import { actRegisterThunk } from "../../../store/auth/actions/actRegisterThunk"
function RegisterForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors , isSubmitting}
  } = useForm({
    resolver: zodResolver(registerSchema)
  })

  const password = watch("password")

  const onSubmitFormRegister = async (data) => {
  const registerData = {
    name: data.userName,
    email: data.email,
    password: data.password,
  };

  try {
    const resultAction = await dispatch(actRegisterThunk(registerData)).unwrap();
    const message = resultAction?.message || "تم التسجيل بنجاح 🎉";
    showSucess(message, navigate, "/login");
    
  } catch (error) {
    const message = error || error?.message || error?.response?.data?.message || "Somthing Went Wrong";
    showError(message);
  }
};

  return (
    <form  style={{borderRadius:"10px"}} className="w-[400px]  p-3.5 relative z-10    bg-white rounded-2xl border border-white border-opacity-30 shadow-lg " onSubmit={handleSubmit(onSubmitFormRegister)}>
      <HeaderForm icon={<AiFillShopping className="text-4xl"/>} title="Create Account" text="Sign up to get started"/>
      <FormInput
        disabled={isSubmitting}
        label="Username"
        name="userName"
        register={register}
        error={errors.userName}
        placeholder="Enter your name"
        icon={<AiOutlineUser/>}
      />

      <FormInput
        disabled={isSubmitting}
        label="Email"
        name="email"
        type="email"
        register={register}
        error={errors.email}
        placeholder="Enter your email"
        icon={<AiOutlineMail/>}
      />

      <FormInput
        disabled={isSubmitting}
        label="Password"
        name="password"
        type="password"
        register={register}
        error={errors.password}
        placeholder="Enter your password"
        password={password}
        showprocess={true}
        icon={<RiLockPasswordLine/>}
      />

      

      <FormInput
        disabled={isSubmitting}
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        register={register}
        error={errors.confirmPassword}
        placeholder="Confirm your name"
        icon={<RiLockPasswordLine/>}
      />

      <ButtonAuth 
        title={isSubmitting ? "Loading..." : "Register"} 
        disabled={isSubmitting} 
      />
      <p className="text-black text-center text-[14px]">Already have an account? <Link  to="/login"  className="text-blue-600 font-semibold">Log in</Link></p>
    </form>
  )
}

export default RegisterForm
