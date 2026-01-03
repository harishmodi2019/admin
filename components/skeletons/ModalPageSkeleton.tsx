import { FC } from "react";

const ModelPageSkeleton: FC = () => {
  return (
    <div className="h-full w-full animate-pulse space-y-6 overflow-scroll">
      <div className="flex flex-wrap items-start justify-between md:flex-nowrap">
        <div className="w-[75ch] space-y-6">
          <div className="h-8 w-3/4 rounded bg-tertiary"></div>
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div className="space-y-4" key={i}>
                <div className="h-6 w-1/2 rounded bg-tertiary"></div>
                <div className="h-40 w-full rounded bg-tertiary"></div>
              </div>
            ))}
          </div>
        </div>
        <div className="sticky top-0 w-96 space-y-4 text-sm">
          <div className="w-full overflow-hidden rounded-xl border-[1px] border-[#F5F5F51F] bg-secondary p-4 text-sm">
            <div className="flex items-center justify-between border-b-[1px] border-[#F5F5F51F] p-3">
              <div className="flex items-center justify-center gap-2">
                <div className="h-5 w-5 rounded-full bg-tertiary"></div>
                <span className="h-4 w-16 rounded bg-tertiary"></span>
              </div>
              <span className="h-4 w-20 rounded bg-tertiary"></span>
            </div>
            <div className="flex max-h-60 min-h-28 items-start justify-between overflow-scroll p-3">
              <div className="grid w-full grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="flex w-full flex-1 items-center justify-between"
                  >
                    <div className="relative flex items-start justify-start gap-2">
                      <div className="flex h-11 w-1 flex-col justify-end overflow-hidden rounded-full bg-tertiary"></div>
                      <div className="flex w-full flex-col gap-2">
                        <span className="h-4 w-12 rounded bg-tertiary"></span>
                        <span className="h-4 w-8 rounded bg-tertiary"></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button
            className="h-12 rounded-md bg-tertiary text-sm capitalize sm:w-full sm:text-xl"
            disabled
          >
            Train Model
          </button>
          <button
            type="button"
            className="h-12 rounded-md bg-tertiary text-xs capitalize sm:w-full sm:text-xl"
            disabled
          >
            Delete Model
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModelPageSkeleton;
