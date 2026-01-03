"use client";
import { FC, useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineEdit } from "react-icons/md";
import { RiDeleteBinFill } from "react-icons/ri";
import { FaInfoCircle } from "react-icons/fa";

interface DropDownAlgorithmProps {
  options: ("approve" | "reject")[];
  handleapprove?: () => void;
  handlereject?: () => void;
}

const DropDownAlgorithmProps: FC<DropDownAlgorithmProps> = ({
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
      <button
        className="p-1 sm:p-2"
        onClick={() => setIsOpen(!isOpen)}
      ></button>
      {isOpen && (
        <div className="absolute right-4 top-10 z-20 justify-center rounded-xl bg-tertiary px-3 py-2 text-xs sm:w-36 sm:px-4 sm:text-base">
          {options?.includes("approve") && (
            <button
              onClick={handleapprove}
              className="flex w-full justify-end gap-4 border-b-[1px] border-secondary py-4"
            >
              <span>Approve Algorithm</span>
            </button>
          )}
          {options?.includes("reject") && (
            <button
              onClick={handlereject}
              className="flex w-full items-center justify-center gap-4 border-secondary py-4 text-red-500 sm:justify-end"
            >
              <span>Reject Algorithm</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default DropDownAlgorithmProps;
