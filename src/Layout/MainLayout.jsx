



import { Outlet } from "react-router";
import { DashboardSidebar } from "../componant/common/DashSidebar";
// import TopHeader from "@componants/sections/HeaderSection/topHeader/TopHeader";
import { useWindowSize } from "../context/WidthContext";
import Header from "../componant/common/Header";


const MainLayout = () => {
  const { width } = useWindowSize();
    const isMobile = width < 1024;
  
    
// ml-64
  return (
    <div  className="dashboard  h-screen">
      <div  className="header z-[60] fixed left-0 top-0 right-0  px-4 bg-white">
        <Header/>
      </div>
    
      <div className="flex  bg-gray-50">
          <DashboardSidebar />
          <main className={`${isMobile ? "w-full mt-[80px]  overflow-y-auto" : " mt-[80px] basis-[calc(100%-16rem)]  overflow-y-auto grow"} p-4`}>
            <Outlet />
          </main>
      </div>
    </div>
  );
};

export default MainLayout;












































