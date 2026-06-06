import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { addCameraSchema } from '../../../validation/camera/addCameraSchema';
import FormInput from "../../feild/Input"
import { AiOutlineMail } from "react-icons/ai";
import { RiLockPasswordLine } from "react-icons/ri";
import ButtonAuth from '../../buttons/auth/ButtonAuth';
import ButtonHandler from '../../buttons/form/ButtonHandle';
import {showError , showSucess} from "../../../utils/toast"
import { useDispatch } from "react-redux";
import actEditUserNameThunk from '../../../store/profile/actions/actEditUserName';
function EditUserNameForm({handleHideModel}) {
   const dispatch = useDispatch();
  const handelResetForm = (e)=>{
    e.preventDefault();
    reset()
  }
    const {
        register,
        handleSubmit,
        reset,
        formState:{errors , isSubmitting}
    } = useForm();

      const submitEditName = async (data) => {
    const userName = {
      name: data.name,
    };

    try {
      await dispatch(actEditUserNameThunk(userName)).unwrap();
      showSucess("Name Edit successfully 🎉");
      handelResetForm();
      handleHideModel();
    } catch (err) {
      showError(err);
    }
};

     

  return (
     <form  style={{borderRadius:"10px"}} className="w-[100%] " onSubmit={handleSubmit(submitEditName)}>
      <FormInput
        label="Name"
        name="name"
        type="text"
        register={register}
        error={errors.name}
        placeholder="Enter new name"
        icon={<RiLockPasswordLine/>}
      />
       <div id="footer" className='flex items-center gap-3'>
        <div id="send-button" className='w-[150px]'>
               <ButtonAuth disabled={isSubmitting} title={isSubmitting ? "Loading..." : "Edit Name"}/>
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

export default EditUserNameForm