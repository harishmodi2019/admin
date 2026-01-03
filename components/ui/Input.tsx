import { cn } from "@/utils/Utils";
import { VariantProps, cva } from "class-variance-authority";
import React, { InputHTMLAttributes, forwardRef } from "react";

const inputVariants = cva("", {
  variants: {
    variant: {
      default:
        "w-[280px] h-[40px] sm:w-[364px] sm:h-[60px] rounded-[5px] bg-tertiary p-4",
      model:
        "w-[280px] h-[50px] w-full sm:w-[364px] lg:w-[640px] border-[1.7px] border-[#D4D7E3] lg:h-[80px]  sm:h-[60px]   rounded-md sm:rounded-[16px] bg-primary sm:bg-midnightBlue p-4 lg:p-6 font-normal",
      datetime: "absolute w-full h-full opacity-0 z-0 left-0 top-0",
      auth: "min-w-[280px] h-[40px] sm:min-w-[364px] w-full  h-[44px] sm:h-[60px] rounded-[10px] border border-softGrey  p-4 bg-[#1A1930]  sm:bg-white  sm:text-black outline-none",
      outlined:
        "min-w-[280px] h-[40px] sm:w-[364px] sm:h-[60px] rounded-[5px] bg-transparent  border border-[#E5E0EB] p-4",
      custom: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(inputVariants({ className, variant }))}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
export default Input;
