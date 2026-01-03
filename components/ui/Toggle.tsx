import React, { FC, InputHTMLAttributes } from "react";

interface ToggleProps extends InputHTMLAttributes<HTMLInputElement> {}

const Toggle: FC<ToggleProps> = ({ ...props }) => {
  return (
    <div className="bo flex h-[40px] w-[280px] items-center justify-between rounded-xl border border-solid bg-midnightBlue p-4 sm:h-[60px] sm:w-[364px]">
      <span className={props.checked ? "text-[#525050]" : "white"}>False</span>
      <label className="relative inline-flex cursor-pointer items-center">
        <input type="checkbox" className="peer sr-only" {...props} />
        <div className="dark:bg-gray-700 after:border-gray-300 dark:border-gray-600 peer h-6 w-11 rounded-full bg-orange-500 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800"></div>
      </label>
      <span className={!props.checked ? "text-[#525050]" : "white"}>True</span>
    </div>
  );
};

export default Toggle;
