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
import actEditCameraThunk from '../../../store/camera/actions/actEditCamera';
import actGetSingleCameraThunk from '../../../store/camera/actions/actGetSingleCameraThunk';
function EditCameraForm({handleHideModel , cameraId}) {
   const dispatch = useDispatch();
  const handelResetForm = ()=>{
    reset()
  }
    const {
        register,
        handleSubmit,
        reset,
        formState:{errors}
    } = useForm({
        resolver: zodResolver(addCameraSchema)
      });

      const submitEditCamera = async (data) => {
        
        const EditCameraData = {
          name: data.name,
          location: data.location,
          streamURL: data.streamURL,
        };

        try {
          // ابعت الـ Data والـ ID في Object واحد
          await dispatch(actEditCameraThunk({ formData: EditCameraData, cameraId })).unwrap();
          showSucess("Camera Edit successfully 🎉");
          handelResetForm();
        } catch (err) {
          showError(err);
        }
    };

      useEffect(()=>{
        const fetchSingleCameraData = async()=>{
             const res = await dispatch(actGetSingleCameraThunk(cameraId)).unwrap();
             reset({
                name:res.name,
                location:res.location,
                streamURL:res.streamURL,
             })
        }
        fetchSingleCameraData()
      },[dispatch , cameraId , reset])


  return (
     <form  style={{borderRadius:"10px"}} className="w-[100%] " onSubmit={handleSubmit(submitEditCamera)}>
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
               <ButtonAuth title="Edit Camera"/>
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

export default EditCameraForm