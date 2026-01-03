import React, { FC, HtmlHTMLAttributes } from "react";

interface FieldContainerProps extends HtmlHTMLAttributes<HTMLDivElement> {}

const FieldContainer: FC<FieldContainerProps> = ({ ...props }) => {
  return <div className="flex flex-col" {...props} />;
};

export default FieldContainer;
