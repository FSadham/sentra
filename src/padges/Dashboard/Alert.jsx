

import React, { useMemo } from 'react'
import Navbar from '../../componant/common/Navbar'
import NotificationCard from '../../componant/notificationCard/NotificationCard'
import Loading from "../../componant/feedback/loading/Loading"
import { useSelector } from 'react-redux';
import LottieAnimation from '../../componant/feedback/lottieFile/LottieAnimation';
function Alert() {
  const { list, loading , error } = useSelector((state) => state.notifications);
  const notificationData = useMemo(()=>{
    return(
    list.length > 0 ? (
        list?.map((notification) => (
         <NotificationCard 
            key={notification.incidentId}
            title={notification.type} // أو حسب العنوان اللي تحبه
            cameraName={notification.camera?.name} // لاحظ إن الكاميرا Object
            confidence={Math.round(notification.confidenceScore * 100)} 
            timeStamp={notification.formattedTime} 
            snapshot={notification.snapshotPath} 
          />
        ))
      ) : (
        <LottieAnimation type="noData" message="No notifications yet." />
      )
    )
  },[list])
  return (
    <div id="alert-page" className='min-h-screen '>
        <Navbar text="Live Incident Alerts" title="Alerts"/>
        <Loading status={loading} error={error}>
            <div className=" flex  flex-wrap items-center gap-2">
              {notificationData}
            </div>
        </Loading>
        
    </div>
  )
}

export default Alert