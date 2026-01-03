"use client";
import { FC, useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineEdit } from "react-icons/md";
import { RiDeleteBinFill } from "react-icons/ri";
import { FaInfoCircle } from "react-icons/fa";

interface DropDownMenuProps {
  options: ("approve" | "reject")[];
  handleApprove?: () => void;
  handleReject?: () => void;
}

const DropdownMenu: FC<DropDownMenuProps> = ({
  options = ["reject"],
  handleApprove,
  handleReject,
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
    <div className="relative rounded-md" ref={dropdownRef}>
      <div className="absolute right-10 top-0 z-20 flex w-[200px] flex-col justify-center rounded-xl bg-primary px-2 py-2 text-xs sm:text-base">
        {options?.includes("approve") && (
          <button
            onClick={handleApprove}
            className="flex w-full justify-center gap-4 border-b-[1px] border-secondary py-4 hover:bg-[#627EE4]/50 hover:bg-primary active:bg-[#627EE4]"
          >
            <span className="inline-flex">Approve Account</span>
          </button>
        )}
        {options?.includes("reject") && (
          <button
            onClick={handleReject}
            className="flex w-full items-center justify-center gap-4 border-secondary py-4 text-red-500 hover:bg-[#627EE4]/50 hover:bg-primary active:bg-[#627EE4]"
          >
            <span>Reject Account</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default DropdownMenu;
