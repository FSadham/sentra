

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import FormInput from "../../feild/Input"
import { AiFillShopping } from "react-icons/ai";
import { Link, useNavigate } from "react-router"
import HeaderForm from "../HeaderForm"
import ButtonAuth from "../../buttons/auth/ButtonAuth"
import { AiOutlineMail } from "react-icons/ai";
import { RiLockPasswordLine } from "react-icons/ri";
import { loginSchema } from "../../../validation/auth/loginSchema";
import { showError, showSucess } from "../../../utils/toast";
import { useDispatch } from "react-redux";
import { actLoginThunk } from "../../../store/auth/actions/actLoginThunk";
function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors , isSubmitting }
  } = useForm({
    resolver: zodResolver(loginSchema)
  })

  const password = watch("password")

  const onSubmitFormLogin = async(data) => {
    const loginData = {
      email:data.email,
      password:data.password,
    }
    try{
      await dispatch(actLoginThunk(loginData)).unwrap()
      showSucess("Authentication Sucessfuly" , navigate , "/dashboard/home")
    }catch(error){
      const message = error || "somthing went wrong"
      showError(message);
    }
  }

  return (
    <form  style={{borderRadius:"10px"}} className="w-[400px]  p-3.5 relative z-10  bg-white rounded-2xl border border-white border-opacity-30 shadow-lg " onSubmit={handleSubmit(onSubmitFormLogin)}>
      <HeaderForm icon={<AiFillShopping className="text-4xl"/>} title="Welcome to Sentra" text="Sign in to continue"/>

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
        showprocess={false}
        icon={<RiLockPasswordLine/>}
      />
      <Link to="/forget-password" className="text-blue-600  mb-3.5 block text-right">Forgot Password?</Link>
      <ButtonAuth title={isSubmitting ? "Loading..." :`Login`} disabled={isSubmitting}/>
     <p className="text-black text-center text-[13px]">Don't have an account? <Link  to="/register"  className="text-blue-600 font-semibold">Create new account</Link></p>
    </form>
  )
}

export default LoginForm
