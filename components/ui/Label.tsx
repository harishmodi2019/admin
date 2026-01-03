import React, { FC, LabelHTMLAttributes } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

const Label: FC<LabelProps> = ({ ...props }) => {
  return (
    <label
      className="font-publicSans my-2 text-[14px] font-normal leading-[20px] tracking-[0%] text-white"
      {...props}
    />
  );
};

export default Label;
