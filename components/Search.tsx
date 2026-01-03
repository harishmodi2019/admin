"use client";

import { cn, replaceSpaces } from "@/utils/Utils";
import Link from "next/link";
import React, { FC, useEffect, useRef, useState } from "react";
import { MdSearch } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

const Search: FC = () => {
  const dispatch = useDispatch();

  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDropdownVisible(true);
  };

  const closeDropdown = () => setDropdownVisible(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="relative flex w-full max-w-96 flex-col" ref={searchRef}>
      <div
        className={cn(
          "relative flex w-full items-center justify-center overflow-hidden rounded-md p-3 text-gray",
          "bg-secondary",
        )}
      >
        <input
          className="h-full w-full bg-transparent px-2 text-white outline-none"
          placeholder="Search Projects"
          onChange={handleSearchChange}
        />
        <button type="button">
          <MdSearch className="text-3xl" />
        </button>
      </div>
    </div>
  );
};

export default Search;
