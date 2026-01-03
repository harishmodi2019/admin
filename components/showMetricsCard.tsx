"use client";

import { FC } from "react";
import Icon from "../components/Icons/Icon";
import { generateRandomShades } from "@/utils/Utils";
import MetricsCardSkeleton from "@/components/skeletons/MetricsCardSkeleton";

interface ShowMetricsCardProps {
  accuracy: { id: number; metric: string; percentage: number }[];
  isLoading?: boolean;
  isFetching?: boolean;
}

const ShowMetricsCard: FC<ShowMetricsCardProps> = ({
  accuracy,
  isLoading,
  isFetching,
}) => {
  const MetricsList = () => {
    if (isLoading || isFetching) return <MetricsCardSkeleton />;
    if (accuracy.length === 0)
      return (
        <h1 className="w-full text-center text-sm capitalize sm:text-xl">
          no metrics added
        </h1>
      );

    return (
      <div className="grid w-full grid-cols-3 2xl:gap-8">
        {accuracy.map((acc) => {
          const { parent, child } = generateRandomShades();
          return (
            <div
              key={acc.id}
              className="flex w-full flex-1 items-center justify-between"
            >
              <div className="relative flex items-start justify-start gap-2">
                <div
                  className="flex h-11 w-1 flex-col justify-end overflow-hidden rounded-full"
                  style={{ backgroundColor: parent }}
                >
                  <div
                    className="w-1 rounded-full"
                    style={{
                      backgroundColor: child,
                      height: `${acc.percentage}%`,
                    }}
                  ></div>
                </div>

                <div className="flex w-full flex-col gap-2">
                  <span className="line-clamp-1 leading-none xl:text-base 2xl:text-lg">
                    {acc.metric}
                  </span>
                  <span className="leading-none xl:text-lg 2xl:text-base">
                    {acc.percentage} {`%`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border-[1px] border-[#F5F5F51F] bg-secondary text-sm">
      <div className="flex items-center justify-between border-b-[1px] border-[#F5F5F51F] p-3">
        <div className="flex items-center justify-center gap-2">
          <Icon name="metrics" />
          <span>Metrics</span>
        </div>
      </div>
      <div className="flex max-h-60 min-h-28 items-start justify-between overflow-scroll p-3">
        <MetricsList />
      </div>
    </div>
  );
};

export default ShowMetricsCard;
