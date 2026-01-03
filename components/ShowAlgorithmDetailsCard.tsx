"use client";

import { replaceSpaces } from "@/utils/Utils";
import Link from "next/link";
import { FC } from "react";
import Icon from "./Icons/Icon";
import ShowAlgorithmDetailsCardSkeleton from "@/components/skeletons/ShowAlgorithmDetailsCardSkeleton";

interface iProps {
  id: number | null;
}
const ShowAlgorithmDetailsCard: FC<iProps> = ({ id }) => {
  return (
    <div className="w-full rounded-xl border-[1px] border-[#F5F5F51F] bg-secondary text-sm">
      <div className="flex items-center justify-between gap-3 border-b-[1px] border-[#F5F5F51F] p-3">
        <div className="flex items-center justify-center gap-2 text-xs sm:text-base">
          <Icon name="algorithm" />
          Algorithms Used
        </div>
        <div className="flex-1 truncate text-sm uppercase sm:text-2xl">
          Yolo 8
        </div>
      </div>
      <div className="space-y-4 p-3">
        <div className="flex items-center justify-between">
          <h1 className="flex-1 truncate text-sm sm:text-xl">Algorithm info</h1>
          <Link
            href={`/`}
            className="flex-1 truncate rounded-md bg-custom_blue p-2 text-center text-xs sm:text-base"
          >
            See Algorithms
          </Link>
        </div>
        <div className="line-clamp-2 text-sm text-gray"></div>
      </div>
    </div>
  );
};

export default ShowAlgorithmDetailsCard;
