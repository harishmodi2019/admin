import { FC } from "react";

interface CardSkeletonProps {}

const CardSkeleton: FC<CardSkeletonProps> = ({}) => {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl border-[1px] border-[#F5F5F51F] bg-secondary text-sm text-[#CCCACA]">
      <div className="relative flex items-center justify-between gap-4 border-b-[1px] border-[#F5F5F51F] p-3">
        <div className="h-6 w-6 rounded-md bg-tertiary"></div>
        <div className="h-4 flex-1 rounded-md bg-tertiary"></div>
        <div className="relative h-6 w-6 rounded-md bg-tertiary"></div>
      </div>
      <div className="flex-1 space-y-2 border-b-[1px] border-[#F5F5F51F] p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-4 w-6 rounded-md bg-tertiary"></div>
            <div className="h-4 w-32 rounded-md bg-tertiary"></div>
          </div>
          <div className="h-6 w-6 rounded-md bg-tertiary"></div>
        </div>
        <div className="h-4 w-full rounded-md bg-tertiary"></div>
        <div className="h-4 w-full rounded-md bg-tertiary"></div>
      </div>
      <div className="flex items-center justify-between p-3">
        <div className="h-6 w-32 rounded-md bg-tertiary"></div>
        <div className="h-6 w-20 rounded-md bg-tertiary"></div>
      </div>
    </div>
  );
};
export default CardSkeleton;
