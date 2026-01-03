const MetricsCardSkeleton = () => {
  return (
    <div className="grid w-full grid-cols-3 gap-8">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex w-full flex-1 items-center justify-between"
        >
          <div className="relative flex items-start justify-start gap-2">
            {/* Vertical bar */}
            <div className="flex h-11 w-2 flex-col justify-end overflow-hidden rounded-full bg-tertiary">
              <div
                className="bg-gray-600 w-2 animate-pulse rounded-full"
                style={{
                  height: `${Math.floor(Math.random() * (80 - 30) + 30)}%`,
                }}
              ></div>
            </div>

            {/* Text placeholders */}
            <div className="flex w-full flex-col gap-2">
              <span className="h-4 w-24 animate-pulse rounded-md bg-tertiary"></span>
              <span className="h-4 w-12 animate-pulse rounded-md bg-tertiary"></span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsCardSkeleton;
