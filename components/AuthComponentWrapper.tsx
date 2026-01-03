import { ReactNode } from "react";
import Logo from "./Logo";

const AuthComponentWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center gap-10 overflow-hidden bg-[#1A1930] px-6 text-white sm:justify-center sm:bg-transparent sm:text-primary">
      <div className="mb-8 mt-12 sm:mb-0 sm:mt-0">
        <Logo />
      </div>

      <div className="flex w-full max-w-[375px] flex-1 flex-col space-y-6 px-1 py-3 sm:max-w-[400px] sm:flex-none sm:justify-center sm:rounded-xl sm:bg-white sm:px-6 sm:py-10 sm:text-black sm:shadow-lg">
        {children}
      </div>
    </div>
  );
};

export default AuthComponentWrapper;
