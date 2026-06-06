import React, { useState } from 'react'
// import LogoCard from './LogoCard'
import CardText from './CardText'
import { BsWifiOff } from "react-icons/bs";
import { FiWifi } from "react-icons/fi";
// import VideoModel from '../module/add/VideoModel';
import ButtonHandler from '../buttons/form/ButtonHandle';
import EditModel from '../module/edit/EditModel';
import { showError, showSucess } from '../../utils/toast';
import { useDispatch } from 'react-redux';
import actDeleteCamereThunk from '../../store/camera/actions/actDeleteCamera';
import { useNavigate } from 'react-router';

export default function CameraCard({page="home" , handleShoweModel , name, streamURL, location, lastActiveAt, status , cameraId }) {
 const navigate = useNavigate();
 const dispatch = useDispatch();

   const handleDeleteCamera = async()=>{
    try{
      await dispatch(actDeleteCamereThunk(cameraId)).unwrap();
      showSucess("Camera Delete successfully")
    }catch(err){
      showError(err)
    }
   }

  return (
    <>

      <div  onClick={()=>  page=== "home" && navigate(`/dashboard/home/video-stream/${cameraId}`)} id="camera-card" className='bg-white p-4 hover:shadow-md shadow-sm w-[370px] cursor-pointer rounded-xl border border-gray-100'>
        
        {/* الجزء العلوي: الصور والنصوص والـ Status */}
        <div id="content-camera-card" className="flex items-start justify-between gap-2 mb-4">
          
          <div className="left-section flex items-start gap-3 min-w-0 flex-1">
            {page === "home" && 
                <span id="card-camera-icon" className={` w-[55px] h-[55px] bg-blue-200 text-blue-700 flex items-center justify-center   rounded text-4xl`}>
                    <FiWifi/>
                </span> 
              }
              <CardText 
                name={name} 
                location={location} 
                lastActiveAt={lastActiveAt} 
                streamURL={streamURL} 
                path={page} // تأكد من تمرير الـ page هنا عشان الـ logic بتاع الـ CardText يشتغل
              />
            </div>

            <div className="status flex-shrink-0">
              <span className={`py-1 px-2 rounded-lg text-[12px] font-medium flex items-center gap-1 ${
                status === "Active" ? "text-green-700 bg-green-100" : "text-red-700 bg-red-100"
              }`}>
                {status === "Active" ? <><FiWifi /> Online</> : <><BsWifiOff /> Offline</>}
              </span>
            </div>
        </div>

        {/* أزرار التحكم تظهر فقط في صفحة الـ setting */}
        {page === "setting" && (
          <div id="button-control" className='flex items-center gap-2 pt-2 border-t border-gray-50'>
            <ButtonHandler handleFunction={()=>handleShoweModel(cameraId)} background='blue-600' title="Edit" />
            <ButtonHandler handleFunction={handleDeleteCamera}  title="Delete" />
          </div>
        )}
      </div>
    </>
  )
}
// // ${page === "alert" && "border-l-4 border-red-700"} 