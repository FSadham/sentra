import React, { lazy, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router';
import SuspenceLoding from '../componant/feedback/suspenceLoding/SuspenceLoding'; // تأكد من المسار
import ProtectRoute from "./ProtectRoute";
import { ThreeDot } from 'react-loading-indicators';

// --- Lazy Loading Components ---
const Register = lazy(() => import("../padges/auth/Register"));
const Login = lazy(() => import("../padges/auth/Login"));
const ResetPassword = lazy(() => import("../padges/auth/ResetPassword"));
const Home = lazy(() => import("../padges/Dashboard/Home"));
const Alert = lazy(() => import("../padges/Dashboard/Alert"));
const Setting = lazy(() => import("../padges/Dashboard/Setting"));
const EditCamera = lazy(() => import("../padges/Dashboard/EditCamera"));
const VideoCamera = lazy(() => import("../padges/Dashboard/VideoCamera"));
const ErrorPage404 = lazy(() => import("../padges/error/404Page"));
const MainLayout = lazy(()=>import("../Layout/MainLayout"))
const ErrorPage403 =  lazy(() => import('../padges/error/Page403'));

function AllRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/home" replace />} />

      {/* Auth route */}
      {/* صفحات الـ Auth - ربما تريد انيميشن مختلف هنا */}
      <Route 
        path="/register" 
        element={<Register />} 
      />
      <Route 
        path="/login" 
        element={<Login />} 
      />
      {/* <Route 
        path="/change-password" 
        element={<SuspenceLoding ><ResetPassword /></SuspenceLoding>} 
      /> */}

      {/* Dashboard routes */}
      <Route element={<ProtectRoute allowedRoles={["Resident", "Admin"]} />}>
        <Route 
          path="/dashboard" 
          element={<Suspense fallback={<div style={{ display: "flex", justifyContent: "center", marginTop: "60px" }}><ThreeDot color="#e9101e" size="medium" text="" textColor="" /></div>}><MainLayout /></Suspense>}
        >
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          
          <Route 
            path="home" 
            element={<SuspenceLoding loadtype="loadingData"><Home /></SuspenceLoding>} 
          />
          
          <Route 
            path="alert" 
            element={<SuspenceLoding loadtype="loadingData"><Alert /></SuspenceLoding>} 
          />

          <Route element={<ProtectRoute allowedRoles={["Admin" , "Resident"]} />}>
            <Route 
              path="setting" 
              element={<SuspenceLoding loadtype="loadingData"><Setting /></SuspenceLoding>} 
            />
            <Route 
              path="setting/edit-Camera" 
              element={<SuspenceLoding loadtype="loadingData"><EditCamera /></SuspenceLoding>} 
            />
          </Route>

          <Route 
            path="home/video-stream/:id" 
            element={<SuspenceLoding loadtype="loadingData"><VideoCamera /></SuspenceLoding>} 
          />
        </Route>
      </Route>

      {/* error route */}
      <Route path="*" element={<ErrorPage404 />} />
      <Route path="/forbiden" element={<ErrorPage403 />} />
    </Routes>
  );
}
export default AllRoutes