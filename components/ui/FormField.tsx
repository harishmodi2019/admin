import { cn } from "@/utils/Utils";
import { FC, ReactNode, HTMLAttributes } from "react";

interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

const FormField: FC<FormFieldProps> = ({ children, className, ...props }) => {
  return (
    <div className={cn("relative space-y-2 w-full", { className })} {...props}>
      {children}
    </div>
  );
};

export default FormField;
