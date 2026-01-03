import { cn } from "@/utils/Utils";
import { VariantProps, cva } from "class-variance-authority";
import React, { ButtonHTMLAttributes, FC } from "react";

const buttonVarients = cva("", {
  variants: {
    variant: {
      default: "bg-tertiary font-roboto capitalize rounded-xl sm:w-fit",
      submit:
        "bg-[#6585F6] sm:bg-[#4E6EE2] font-roboto capitalize  rounded-md sm:rounded-[10px] w-full sm:w-[140px]",
      cancel: "bg-custom_red capitalize font-roboto rounded-xl sm:w-fit",
      outline:
        "rounded-sm  font-roboto rounded-[6px] sm:rounded-xl border sm:border-1 border-custom_blue w-full sm:w-fit mb-2 sm:mb-0 text-xs sm:text-base",
    },
    size: {
      default: "px-[10px] py-[10px] sm:px-6 sm:py-3",
      medium: "px-4 py-2",
      large: "px-6 py-3",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVarients> {}

const Button: FC<ButtonProps> = ({ className, size, variant, ...props }) => {
  return (
    <button
      className={cn(buttonVarients({ variant, size, className }))}
      {...props}
    />
  );
};

export default Button;
