import { FC } from "react";
import Spinner from "../Spinner";

interface LoaderProps {}

const Loader: FC<LoaderProps> = ({}) => {
  return (
    <div className="relative flex h-[75vh] w-full items-center justify-center gap-4 overflow-scroll pb-20 lg:items-start lg:justify-start">
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform">
        <Spinner />
      </div>
    </div>
  );
};
export default Loader;
