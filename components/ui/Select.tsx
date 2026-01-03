import { cn } from "@/utils/Utils";
import { VariantProps, cva } from "class-variance-authority";
import { SelectHTMLAttributes, forwardRef } from "react";

const selectVariants = cva("", {
  variants: {
    variant: {
      default:
        "w-[280px] h-[40px] sm:w-[364px] sm:h-[60px] rounded-[5px] bg-tertiary sm:p-4",
      model:
        "w-[280px] h-[40px] sm:w-[364px] lg:w-[640px] border-[1.7px] lg:h-[80px]  sm:h-[60px]  rounded-sm sm:rounded-[10px]   bg-primary sm:bg-midnightBlue sm:p-4 lg:p-6",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement>,
    VariantProps<typeof selectVariants> {}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <>
        <select
          ref={ref}
          className={cn(selectVariants({ className, variant }))}
          {...props}
        />
      </>
    );
  },
);
Select.displayName = "Select";

export default Select;
