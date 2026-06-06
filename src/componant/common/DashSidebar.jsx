
import React, { useState, useEffect } from "react"; // ضفنا useEffect
import { dashboardLinks } from "../../data/DahLink";
import { BsChevronRight } from "react-icons/bs";
import { useWindowSize } from "../../context/WidthContext";
import { NavLink, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineLogout } from "react-icons/hi";
import { useDispatch } from "react-redux";
import { logout } from "../../store/auth/slice/authSlice"; 
import { showError, showSucess } from "../../utils/toast";
import actLogout from "../../store/auth/actions/actLogout";

export const DashboardSidebar = () => {
  const { isSidebarOpen, closeSidebar, collapsed, width, setCollapsed } = useWindowSize();
  const [openItems, setOpenItems] = useState({});
  const dispatch = useDispatch();
  const isMobile = width < 1024;
  const location = useLocation();
  const navigate = useNavigate()
  // 1. حل مشكلة الـ Collapsed في الموبايل: 
  // لما الشاشة تصغر، بنلغي الـ collapsed عشان الاسم يظهر دايماً
  useEffect(() => {
    if (isMobile) {
      setCollapsed(false);
    }
  }, [isMobile, setCollapsed]);

  const toggleItem = (title) => {
    setOpenItems((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleLogout = (e) => {
    e.preventDefault();
    try{
      dispatch(actLogout()).unwrap();
      dispatch(logout());
      // showSucess("logout Sucessfuly" , navigate , "/dashboard/home")
    }catch(error){
      const message = error || "somthing went wrong"
      showError(message);
    }
    
  };

  const sidebarContent = (
    <motion.div
      initial={{ x: -250 }}
      animate={{
        x: 0,
        width: collapsed ? 80 : 256,
      }}
      exit={{ x: -250 }}
      transition={{ duration: 0.3 }}
      // منع الـ scroll من الحاوية الكبيرة عشان ما يظهرش وقت الـ animation
      className="bg-white h-full border-r shadow-lg flex flex-col justify-between overflow-hidden" 
    >
      <div className="flex flex-col h-full overflow-hidden">
        {/* Header Mobile - إضافة اسم الموقع */}
        {isMobile && (
          <div className="p-4 border-b flex justify-between items-center bg-white">
            <span className="text-xl font-bold text-blue-700">SENTRA</span>
            <button
              onClick={closeSidebar}
              className="text-gray-500 text-2xl p-1 hover:bg-gray-100 rounded-full"
            >
              ✕
            </button>
          </div>
        )}

        {/* Links Container - جعل الـ scroll هنا فقط */}
        <nav className={`p-3 space-y-5 overflow-y-auto flex-1 custom-scrollbar ${isMobile ? "" : "mt-[75px]"}`}>
          {dashboardLinks.map((item) => {
            const isParentActive =
              item.link === location.pathname ||
              (item.children &&
                item.children.some((child) =>
                  location.pathname.startsWith(child.link)
                ));

            return (
              <div key={item.title}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleItem(item.title)}
                      className={`flex items-center justify-between w-full p-2 rounded-lg mb-2 font-medium transition-colors ${
                        isParentActive ? "bg-gray-200 text-gray-900" : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{item.icon}</span>
                        {!collapsed && <span>{item.title}</span>}
                      </span>
                      {!collapsed && (
                        <span className={`transition-transform duration-300 ${openItems[item.title] ? "rotate-90" : ""}`}>
                          <BsChevronRight />
                        </span>
                      )}
                    </button>
                    <AnimatePresence>
                      {openItems[item.title] && !collapsed && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="ml-6 border-l pl-3 overflow-hidden"
                        >
                          {item.children.map((child) => (
                            <li key={child.title}>
                              <NavLink
                                to={child.link}
                                onClick={closeSidebar}
                                className={({ isActive }) =>
                                  `block p-2 text-sm rounded-lg mb-2 transition-colors no-underline ${
                                    isActive ? "bg-gray-300 font-semibold text-blue-700" : "hover:bg-gray-100 text-gray-600"
                                  }`
                                }
                              >
                                {child.title}
                              </NavLink>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <NavLink
                    to={item.link}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `flex items-center gap-2 p-2 rounded-lg no-underline transition-all ${
                        isActive ? "bg-gray-300 font-semibold text-blue-700" : "hover:bg-gray-100 text-gray-700"
                      }`
                    }
                  >
                    <span className="text-lg">{item.icon}</span>
                    {!collapsed && <span>{item.title}</span>}
                  </NavLink>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Logout Button */}
      <div className="p-3 border-t border-gray-100 bg-white">
        <button
          onClick={(e)=>handleLogout(e)}
          className="flex items-center cursor-pointer gap-2 w-full p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
        >
          <span className="text-xl">
            <HiOutlineLogout />
          </span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </motion.div>
  );

  if (!isMobile) {
    return (
      <aside className="sticky z-50 left-0 top-0 h-screen transition-all duration-300">
        {sidebarContent}
      </aside>
    );
  }

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeSidebar}
          />
          <div className="relative z-10 h-full">
            {sidebarContent}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};