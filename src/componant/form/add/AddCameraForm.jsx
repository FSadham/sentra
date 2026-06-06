import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form'
import { addCameraSchema } from '../../../validation/camera/addCameraSchema';
import FormInput from "../../feild/Input"
import { AiOutlineMail } from "react-icons/ai";
import { RiLockPasswordLine } from "react-icons/ri";
import ButtonAuth from '../../buttons/auth/ButtonAuth';
import ButtonHandler from '../../buttons/form/ButtonHandle';
import {showError , showSucess} from "../../../utils/toast"
import { useDispatch } from "react-redux";
import actAddCameraThunk from '../../../store/camera/actions/actAddCamera';
function AddCameraForm({handleHideModel}) {
   const dispatch = useDispatch();
  const handelResetForm = ()=>{
    reset()
  }
    const {
        register,
        handleSubmit,
        reset,
        formState:{errors , isSubmitting}
    } = useForm({
        resolver: zodResolver(addCameraSchema)
      });

      const submitAddCamera = async(data)=>{
        const addCameraData = {
          name:data.name,
          location:data.location,
          streamURL:data.streamURL
        }

        try{
          await dispatch(actAddCameraThunk(addCameraData)).unwrap();
          showSucess("Camera added successfully 🎉");
          handelResetForm();
        }catch(err){
          showError(err)
        }
      }
  return (
     <form  style={{borderRadius:"10px"}} className="w-[100%] " onSubmit={handleSubmit(submitAddCamera)}>
      <FormInput
        label="Camera Name"
        name="name"
        type="text"
        register={register}
        error={errors.name}
        placeholder="e.g, Front Door, Parking Lot"
        icon={<AiOutlineMail/>}
      />

      <FormInput
        label="Camera IP / RTSP URL"
        name="streamURL"
        type="url"
        register={register}
        error={errors.streamURL}
        placeholder="rtsp://192.168.1.100:554/stream"
        icon={<RiLockPasswordLine/>}
      />

      <FormInput
        label="Location"
        name="location"
        type="text"
        register={register}
        error={errors.location}
        placeholder="e.g, Main Entrance, Back Yard"
        icon={<RiLockPasswordLine/>}
      />
       <div id="footer" className='flex items-center gap-3'>
        <div id="send-button" className='w-[150px]'>
               <ButtonAuth disabled={isSubmitting} title={isSubmitting ? "Loading...":"Add Camera"}/>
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

export default AddCameraForm