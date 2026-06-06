import React, { useEffect, useMemo, useState } from 'react'
// import Card from '../../componant/card/Card'
import Navbar from '../../componant/common/Navbar'
import AddModel from "../../componant/module/add/AddModel"
import { useDispatch, useSelector } from 'react-redux';
import actGetAllCamerasThunk from '../../store/camera/actions/actGetAllCameras';
import { showError } from '../../utils/toast';
import CameraCard from '../../componant/cameraCard/CameraCard';
// import VideoModel from '../../componant/module/add/VideoModel';
import Loading from "../../componant/feedback/loading/Loading"
import LottieAnimation from '../../componant/feedback/lottieFile/LottieAnimation';
function Home() {
  const [visible , setVisible] = useState(false);
  const dispatch = useDispatch();
  const {cameraRecords , loading , error} = useSelector((state)=>state.camera.list)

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

const allDataCamer = useMemo(()=>{
  return cameraRecords.length > 0 
  ?
  cameraRecords?.map((camera)=>(
    <CameraCard key={camera.cameraId} {...camera}/>
  ))
  :
  <LottieAnimation type="emptyShoping" message="There is are no camera store" />
},[cameraRecords])

  const handleHideModel = ()=>{
    setVisible(false)
  }
  const handleShowModel = ()=>{
    setVisible(true)
  }
  return (
    <>
   <AddModel header="Add Camera" handleHideModel={handleHideModel} visible={visible} />
    <div id="home-page">
     <Navbar handleShowModel={handleShowModel} text="Manage your security cameras" page="home"/>
      <Loading status={loading} error={error}>
          <div className="content flex flex-wrap items-center gap-2">
            {allDataCamer}
          </div>
      </Loading>
      
    </div>
     </>
  )
}

export default Home