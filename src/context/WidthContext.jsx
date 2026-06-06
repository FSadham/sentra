

import React, { createContext, useState, useEffect, useContext } from "react";



 const WindowContext = createContext(undefined);

export const WindowProvider = ({ children }) => {
  const [width, setWidth] = useState(window.innerWidth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);
  


  const value = { width, isSidebarOpen, toggleSidebar, closeSidebar , collapsed, setCollapsed };

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
};

export const useWindowSize = ()=> {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error("useWindowSize must be used within a WindowProvider");
  }
  return context;
};
