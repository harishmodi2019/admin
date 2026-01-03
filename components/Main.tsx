"use client";
import { minimizeSidebarState } from "@/redux/features/sidebarSlice";
import { cn } from "@/utils/Utils";
import React, { FC, ReactNode } from "react";
import { useSelector } from "react-redux";

interface MainProps {
  children: ReactNode;
}

const Main: FC<MainProps> = ({ children }) => {
  const minimizeSidebar = useSelector(minimizeSidebarState);
  return (
    <main
      className={cn(
        "relative h-screen space-y-8 overflow-scroll transition-all duration-300 sm:ml-20",
        "p-3 sm:p-6",
        {
          "sm:ml-80": !minimizeSidebar,
          "sm:p-3": !minimizeSidebar,
        },
      )}
    >
      {children}
    </main>
  );
};

export default Main;
