const ShowAlgorithmDetailsCardSkeleton = () => {
  return (
    <div className="w-full animate-pulse rounded-xl border-[1px] border-[#F5F5F51F] bg-secondary text-sm">
      <div className="flex items-center justify-between gap-3 border-b-[1px] border-[#F5F5F51F] p-3">
        <div className="flex items-center gap-2 text-xs sm:text-base">
          <div className="h-6 w-6 rounded bg-tertiary"></div>
          <div className="h-4 w-24 rounded bg-tertiary"></div>
        </div>
        <div className="h-6 w-1/3 rounded bg-tertiary sm:h-8"></div>
      </div>

      <div className="space-y-4 p-3">
        <div className="flex items-center justify-between">
          <div className="h-4 w-28 rounded bg-tertiary"></div>
          <div className="h-8 w-32 rounded bg-tertiary"></div>
        </div>

        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-tertiary"></div>
          <div className="h-4 w-3/4 rounded bg-tertiary"></div>
        </div>
      </div>
    </div>
  );
};

export default ShowAlgorithmDetailsCardSkeleton;
