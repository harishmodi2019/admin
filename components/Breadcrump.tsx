"use client";

import { MdKeyboardArrowRight } from "react-icons/md";
import HomeSvg from "@/public/svg/HomeSvg";
import { cn } from "@/utils/Utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { FC } from "react";


interface BreadcrumbProps {}

const Breadcrumb: FC<BreadcrumbProps> = ({}) => {
  const homepath = usePathname();
  const path = usePathname().split("/");
  let currentLink: string = " ";

  const crumbs = path
    .filter((crumb) => crumb !== "")
    .map((crumb, index, array) => {
      currentLink = currentLink + `/${crumb}`;

      const isFirst = index === 0;
      const isLast = index === array.length - 1;
      const isMiddle = !isFirst && !isLast;
      return (
        <div
          key={index}
          className={cn(
            "flex items-center justify-center gap-1 bg-primary text-gray",
            {
              "text-white": isLast,
              "hidden sm:flex": isMiddle && array.length > 2,
            },
          )}
        >
          <MdKeyboardArrowRight />
          <Link href={currentLink}>
            <h1 className="max-w-[112px] truncate text-xs capitalize sm:text-xl">
              {crumb.split("-").join(" ")}
            </h1>
          </Link>
        </div>
      );
    });

  return (
    <div className="flex-wrap:nowwrap flex items-center justify-start gap-1 sm:text-xl">
      <Link
        href="/"
        className={cn("flex items-center justify-center gap-1 text-gray", {
          "text-white": homepath === "/",
        })}
      >
        <HomeSvg />
        <h1 className="hidden capitalize sm:block">Dashboard</h1>
      </Link>

      <div className="hidden sm:flex"> {crumbs}</div>
      <div className="flex sm:hidden">
        {crumbs.length > 0 && crumbs[0]}

        {crumbs.length > 2 && (
          <div className="flex items-center gap-1 text-gray">
            <MdKeyboardArrowRight />
            <span>...</span>
          </div>
        )}
        {crumbs.length >= 2 && crumbs.slice(-1)}
      </div>
    </div>
  );
};

export default Breadcrumb;
