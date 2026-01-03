import { FC, ReactNode } from "react";

interface ErrorTextProps {
  children: ReactNode;
}

const ErrorText: FC<ErrorTextProps> = ({ children }) => {
  return <p className="text-red-500">{children}</p>;
};

export default ErrorText;
