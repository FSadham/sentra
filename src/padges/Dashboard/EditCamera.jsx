import React, { useCallback, useEffect, useMemo, useState } from 'react'
import actGetAllCamerasThunk from '../../store/camera/actions/actGetAllCameras';
import { showError } from '../../utils/toast';
import { useDispatch, useSelector } from 'react-redux';
// import EditModel from '../../componant/module/edit/EditModel';
import Navbar from '../../componant/common/Navbar';
import CameraCard from '../../componant/cameraCard/CameraCard';
import Loading from '../../componant/feedback/loading/Loading';
import LottieAnimation from '../../componant/feedback/lottieFile/LottieAnimation';
import EditModel from '../../componant/module/edit/EditModel';

function EditCamera() {
  const [cameraId , setCameraId] = useState(null);
 const [visible , setVisible] = useState(false);
  
     const dispatch = useDispatch();
  const {cameraRecords ,loading , error} = useSelector((state)=>state.camera.list)
    useEffect(() => {
      const fetchData = async () => {
        try {
          await dispatch(actGetAllCamerasThunk()).unwrap();
        } catch (error) {
          showError(error);
        }
      };
  fetchData();
}, [dispatch]);

 const handleHideModel = useCallback(()=>{
     setVisible(false)
   },[])
 const handleShoweModel = useCallback((id)=>{
     setVisible(true);
     setCameraId(id)
   },[])
const handleGetCameraId = useCallback((id)=>{
  setCameraId(id)
},[])

const allDataCamer = useMemo(()=>{
  return (
    cameraRecords.length > 0
    ?
    cameraRecords?.map((camera)=>(
    <CameraCard handleShoweModel={handleShoweModel} page="setting" key={camera.cameraId} {...camera}/>
  ))
  :
  (
        <LottieAnimation type="noData" message="No notifications yet." />
      )
  )
},[cameraRecords])


 
  return (
     <>
      <EditModel formName="editCamera" cameraId={cameraId} header="Edit Camera" handleHideModel={handleHideModel} visible={visible} />
    <div id="edit-camera-page">
     <Navbar title="Setting" text="Edit your security cameras"/>
     <Loading status={loading} error={error}>
        <div className="content flex flex-wrap items-center gap-2">
          {allDataCamer}
      </div>
     </Loading>
      
    </div>
     </>
  )
}

export default EditCamera