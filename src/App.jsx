
// import { AuthProvider } from "./context/AuthProvider"
import { WindowProvider } from "./context/WidthContext"
import AllRoutes from "./routes/AllRoutes"
import { ToastContainer } from 'react-toastify';
import { PrimeReactProvider } from 'primereact/api';
import "primereact/resources/themes/lara-light-cyan/theme.css";
// new notification connect
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setupSignalR } from './hook/useAlert'; // المسار بتاع ملفك
import  {actGetNotificationsThunk}  from './store/notification/actions/actGetAllNotifications';
import actFetchUserProfile from "./store/profile/actions/actFetchUserProfile";
function App() {
  
  const dispatch = useDispatch();
  
  // سحب البيانات من الـ Store
  const {accessToken} = useSelector((state)=> state.auth.userInfo); // تأكد من اسم الـ slice عندك
  const { enableSounds, enableNotifications } = useSelector((state) => state.settings);

  useEffect(() => {
    // 1. جلب الإشعارات القديمة أول ما التطبيق يفتح
    if (accessToken) {
      dispatch(actGetNotificationsThunk());
    }

    // 2. تشغيل الـ SignalR
    let connection;
    if (accessToken) {
      connection = setupSignalR(dispatch, accessToken, enableSounds, enableNotifications);
    }

    // 3. تنظيف الاتصال عند إغلاق التطبيق (Cleanup)
    return () => {
      if (connection) {
        connection.stop();
      }
    };
  }, [dispatch, accessToken, enableSounds, enableNotifications]);

  useEffect(()=>{
    if(accessToken){
    dispatch(actFetchUserProfile())
    }
  },[dispatch , accessToken])
 
  return (
    
    <WindowProvider>
        <PrimeReactProvider>
              <AllRoutes/>
        </PrimeReactProvider>
    <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            // transition={Bounce}
        />
    </WindowProvider>
  )
}

export default App
