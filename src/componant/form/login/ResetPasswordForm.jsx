import { useCallback } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { AiFillShopping , AiOutlineArrowLeft} from "react-icons/ai";
import { Link, useNavigate } from "react-router";
import ButtonAuth from "../../buttons/auth/ButtonAuth";
import ButtonHandler from "../../buttons/form/ButtonHandle";
import { RiLockPasswordLine } from "react-icons/ri";
import axios from "axios";
import { resetPasswordSchema } from "../../../validation/auth/resetPasswordSchema";
import FormInput from "../../feild/Input";
function ResetPasswordForm({handleHideModel}) {
    const navigate = useNavigate();
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors , isSubmitting },
  } = useForm({
      resolver: zodResolver(resetPasswordSchema)
    })
  const onSubmit= async(data) => {
    const resetPassswordData = {
      currentPassword:data?.currentPassword,
      newPassword:data?.newPassword,
    }
      try {
      const response = await axios("/api/user/change-password",resetPassswordData );
      if (response.ok) {
        alert("تم تغيير كلمة المرور بنجاح");
        handleHideModel();
        // navigate("/login");
      } else {
        alert("حدث خطأ أثناء تغيير كلمة المرور");
      }
    } catch (error) {
      console.error("Error:", error);
    }
      reset();
    }

    const handelResetForm = (e)=>{
      e.preventDefault();
      reset();
    }
  return (
    
<form  style={{borderRadius:"10px"}}  onSubmit={handleSubmit(onSubmit)}>
  <FormInput
          disabled={isSubmitting}
          label="Old Password"
          name="currentPassword"
          type="password"
          register={register}
          error={errors.currentPassword}
          placeholder="Confirm your name"
          icon={<RiLockPasswordLine/>}
        />
  
  <FormInput
          disabled={isSubmitting}
          label="New Password"
          name="newPassword"
          type="password"
          register={register}
          error={errors.newPassword}
          placeholder="Enter your password"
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

   <div id="footer" className='flex items-center gap-3'>
        <div id="send-button" className='w-[150px]'>
               <ButtonAuth title="Change Password"/>
        </div>
        <div id="send-button" className='w-[150px]'>
               <ButtonHandler title="reset" background="blue-600" handleFunction={handelResetForm}/>
        </div>
        <div id="cancel-button" className='w-[150px]'>
               <ButtonHandler title="Cancle"  handleFunction={handleHideModel}/>
        </div>
          </div>
  
  
</form>
  )
  
}

export default ResetPasswordForm