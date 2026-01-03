"use client";
import { FC, useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";

interface DropDownModalMenuProps {
  options: ("approve" | "reject")[];
  handleapprove?: () => void;
  handlereject?: () => void;
}

const DropdownModalMenu: FC<DropDownModalMenuProps> = ({
  options = ["reject"],
  handleapprove,
  handlereject,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="absolute right-10 top-0 z-20 flex w-40 flex-col justify-center rounded-xl bg-secondary py-2 text-xs sm:text-base">
        {options?.includes("approve") && (
          <button
            onClick={handleapprove}
            className="flex w-full justify-center gap-4 border-b-[1px] border-secondary py-4 hover:bg-primary"
          >
            <span className="inline-flex">Approve Model</span>
          </button>
        )}
        {options?.includes("reject") && (
          <button
            onClick={handlereject}
            className="flex w-full items-center justify-center gap-4 border-secondary py-4 text-red-500 hover:bg-primary"
          >
            <span>Reject Modal</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default DropdownModalMenu;
