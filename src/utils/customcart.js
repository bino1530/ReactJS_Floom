import { useState } from "react";

const useSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const showSidebarCart = () => {
    setIsSidebarOpen(true);
    document.body.classList.add("lock-scroll");
  };

  const hideSidebarCart = () => {
    setIsSidebarOpen(false);
    document.body.classList.remove("lock-scroll"); 

  };

  return { isSidebarOpen, showSidebarCart, hideSidebarCart };
};

export default useSidebar;
