"use client";
import { cn } from "@/utils/Utils";
import { useState } from "react";
import Image from "next/image";
import AdminTabs from "@/components/tabs/AdminTabs";

const AdminProfile = () => {
  const [seletedProfileTab, setSelectedProfileTab] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const renderComponent = AdminTabs.find(
    (_, i) => i === seletedProfileTab,
  )?.component;
  return (
    <div className="h-full w-full space-y-8 overflow-scroll p-6">
      <div className="rounded-lg bg-[#222137] p-4 sm:hidden">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex w-full items-center justify-between rounded-lg text-white"
        >
          <div className="flex w-full justify-between px-2 text-sm">
            <div className="flex gap-4">
              {AdminTabs[seletedProfileTab].icon}
              {AdminTabs[seletedProfileTab].name}
            </div>
            <div>
              <Image
                src="/svg/dropdown.svg"
                alt="dropdown-svg"
                width={16}
                height={16}
                className={cn("transition-transform duration-300", {
                  "rotate-90": isDropdownOpen,
                })}
              />
            </div>
          </div>
        </button>

        {isDropdownOpen && (
          <div className="z-10 mt-2 rounded-lg border-none bg-primary shadow-lg">
            {AdminTabs.map((tab, i) => (
              <button
                key={tab.id}
                className={cn(
                  "flex w-full items-center gap-2 px-4 py-2 text-left text-white hover:bg-secondary",
                  i === seletedProfileTab ? "bg-tertiary" : "",
                )}
                onClick={() => {
                  setSelectedProfileTab(i);
                  setIsDropdownOpen(false);
                }}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid grid-cols-3 rounded-lg bg-secondary">
        {AdminTabs.map((tab, i) => {
          const { id, name, icon } = tab;
          return (
            <button
              key={id}
              className={cn("flex items-center justify-center gap-2 p-4", {
                ["border-b border-white"]: i === seletedProfileTab,
              })}
              onClick={() => setSelectedProfileTab(i)}
            >
              {icon}
              {name}
            </button>
          );
        })}
      </div>
      {renderComponent}
    </div>
  );
};

export default AdminProfile;
