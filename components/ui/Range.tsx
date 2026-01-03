import React, { FC, InputHTMLAttributes, useEffect } from "react";

interface RangeProps extends InputHTMLAttributes<HTMLInputElement> {
  range: number;
}

const Range: FC<RangeProps> = ({ range, ...props }) => {
  return (
    <div className="relative flex h-[40px] w-[280px] items-center justify-between gap-2 sm:h-[60px] sm:w-[364px]">
      <input
        className="h-full w-[50px] appearance-none border rounded-[5px] bg-midnightBlue text-center"
        placeholder="value"
        type="number"
        value={range || props.min}
        {...props}
      />
      <input
        type="range"
        style={{
          //@ts-expect-error
          backgroundSize: `${(range / props.max) * 100}% 100%`,
        }}
        value={range || props.min}
        className="bg-gray-200 dark:bg-gray-700 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#383838]"
        {...props}
      />
    </div>
  );
};

export default Range;
