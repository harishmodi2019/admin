"use client";
import {
  AnchorHTMLAttributes,
  FC,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  MdChevronRight,
  MdHome,
  MdList,
  MdOutlineDataset,
  MdSettings,
} from "react-icons/md";
import { RxBoxModel } from "react-icons/rx";

import {
  minimizeSidebarState,
  toggleMinimizeSidebar,
} from "@/redux/features/sidebarSlice";
import { cn } from "@/utils/Utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TbCaptureFilled } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import Logo from "./Logo";
import Search from "./Search";

interface NavWrapperProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon: ReactNode;
  name: string;
  minimize: boolean;
  href: string;
}
const NavWrapper: FC<NavWrapperProps> = ({
  href,
  icon,
  name,
  minimize,
  ...props
}) => {
  const path = usePathname();

  return (
    <Link
      href={href}
      {...props}
      className={cn(
        "flex w-full items-center space-x-2 rounded-md p-2 text-gray transition-all duration-300",
        "hover:bg-[#222137] hover:text-white",
        {
          "bg-custom_blue text-white":
            path.toLowerCase() === href.toLowerCase(),
          "w-full": !minimize,
        },
      )}
    >
      <span className="sm:text-3xl">{icon}</span>
      <span
        className={cn("flex items-center truncate capitalize text-[#BFBFBF]", {
          "sm:hidden": minimize,
          "space-x-4 font-audiowide text-[16px] font-normal text-white":
            name === "Instaviv",
        })}
      >
        {name}
      </span>
    </Link>
  );
};

interface SidebarProps {}

const Sidebar: FC<SidebarProps> = ({}) => {
  const dispatch = useDispatch();
  const minimizeSidebar = useSelector(minimizeSidebarState);
  const [openSidebar, setOpenSidebar] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const sidebarToggleRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: MouseEvent) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
      if (!sidebarToggleRef.current?.contains(e.target as Node)) {
        setOpenSidebar(false);
      }
    }
  };
  useEffect(() => {
    if (openSidebar) {
      document.addEventListener("click", handleClick);
    }
    return () => {
      document.removeEventListener("click", handleClick);
    };
  });

  const toggleSidebar = () => {
    setOpenSidebar((prev) => !prev);
  };

  return (
    <>
      <div
        className="flex flex-row justify-between px-3 py-3 sm:px-0 sm:py-0"
        ref={sidebarToggleRef}
      >
        <button onClick={toggleSidebar} className="p-4 sm:hidden">
          <Image
            src="/svg/burger-classic.svg"
            alt="burger-icon"
            width={30}
            height={30}
          />
        </button>
      </div>
      <aside
        ref={sidebarRef}
        id="default-sidebar"
        className={cn(
          "fixed left-0 top-0 z-40 h-screen w-[90%] transition-all duration-300 sm:w-80 sm:translate-x-0",
          {
            "-translate-x-full": !openSidebar,
            "sm:w-20": minimizeSidebar,
          },
        )}
        aria-label="Sidebar"
      >
        <div
          className={cn(
            "relative flex h-full w-full flex-col bg-primary px-6 shadow-[8px_0px_14px_0px_#00000040] sm:space-y-3 sm:space-y-6 sm:px-8 sm:pb-16",
            {
              "sm:items-center sm:px-0": minimizeSidebar,
            },
          )}
        >
          <div className="flex w-full flex-col items-center justify-center">
            <div className="ml-4 flex w-full flex-row items-center justify-between pt-8 sm:hidden sm:w-auto sm:pt-0">
              <Logo className="h-[18px] w-[61px]" />

              <button className="sm:hidden" onClick={toggleSidebar}>
                <Image
                  src="/svg/burger-classic.svg"
                  alt="slid-icon"
                  width={30}
                  height={30}
                />
              </button>
            </div>
          </div>

          <div className="ml-2 flex hidden h-[30px] w-[85%] justify-between space-y-6 sm:block">
            <button
              type="button"
              onClick={() => dispatch(toggleMinimizeSidebar())}
              className="hidden rounded-full text-2xl sm:block"
            >
              <Image
                src="/svg/slide_icon.svg"
                alt="slide-icon"
                width={30}
                height={30}
                className={cn(
                  "transitiona-all absolute right-5 top-[5%] hidden duration-300 ease-linear sm:block",
                  { "rotate-180": minimizeSidebar },
                )}
              />
            </button>

            <div className="flex hidden h-[30px] w-full sm:block">
              {!minimizeSidebar && <Logo />}
            </div>
          </div>
          <div
            className={cn(
              "flex w-full justify-start justify-between pb-[1rem] pt-[1.25rem] sm:pt-8",

              { "sm:w-fit sm:justify-center": minimizeSidebar },
            )}
          >
            <NavWrapper
              href="/profile"
              icon={
                <Image
                  src="/logo2.png"
                  height={42}
                  width={42}
                  className="object-conver h-7 w-7"
                  alt="instaviv"
                />
              }
              name="Instaviv"
              minimize={minimizeSidebar}
            />
          </div>

          {/* <Search forSidebar={true} /> */}
          <div
            className={cn("!mt-0 flex w-full flex-col items-start gap-[24px]", {
              "sm:w-fit sm:items-center": minimizeSidebar,
            })}
          >
            <NavWrapper
              href="/"
              icon={<MdHome />}
              name="Dashboard"
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href="/data-capture"
              icon={<TbCaptureFilled />}
              name="Data Capture"
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href="/datasets"
              icon={<MdOutlineDataset />}
              name="Datasets"
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href={`/algorithms`}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="23"
                  fill="none"
                  viewBox="0 0 24 23"
                >
                  <path
                    fill="currentColor"
                    d="M21.535 13.178a3.13 3.13 0 0 0-2.663-2.227 3.12 3.12 0 0 0-3.075 1.61 3.1 3.1 0 0 0-.389 1.625l-3.793.458c0-.09-.034-.18-.062-.27a4.7 4.7 0 0 0-1.147-1.967l4.863-4.536a3.119 3.119 0 0 0 4.234-4.2 3.13 3.13 0 0 0-1.268-1.295 3.119 3.119 0 0 0-3.924 4.668l-4.926 4.571a4.75 4.75 0 0 0-1.868-.618L8.58 8.17q.236-.03.465-.097a3.133 3.133 0 0 0 2.119-3.87 3.126 3.126 0 0 0-5.738-.632A3.126 3.126 0 0 0 6.662 7.81q.277.146.577.236l-1.126 2.98A4.774 4.774 0 1 0 8.322 20.3a4.79 4.79 0 0 0 3.432-4.363l3.988-.48a3.13 3.13 0 0 0 2.778 1.724c.296-.001.591-.043.875-.125a3.1 3.1 0 0 0 1.87-1.5c.4-.726.497-1.58.27-2.377m-6.356-8.912a1.79 1.79 0 0 1 1.618-.98A1.84 1.84 0 0 1 18.534 4.6a1.827 1.827 0 0 1-2.633 2.084 1.827 1.827 0 0 1-.694-2.48zM6.412 5.572A1.82 1.82 0 0 1 9.354 3.68a1.827 1.827 0 0 1-.677 3.128 1.834 1.834 0 0 1-2.265-1.236m3.626 11.81a3.47 3.47 0 0 1-2.084 1.666 3.473 3.473 0 0 1-4.029-5.008 3.47 3.47 0 0 1 2.084-1.667c.316-.094.644-.14.973-.14a3.473 3.473 0 0 1 3.056 5.148m10.1-2.453a1.86 1.86 0 0 1-1.09.875 1.833 1.833 0 0 1-2.084-2.633 1.86 1.86 0 0 1 1.612-.951c.304 0 .603.079.868.229a1.82 1.82 0 0 1 .695 2.48"
                  ></path>
                </svg>
              }
              name={"Algorithms"}
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href={`/models`}
              icon={<RxBoxModel />}
              name={"Models"}
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href={`/explore-algorithm`}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="23"
                  fill="none"
                  viewBox="0 0 24 23"
                >
                  <path
                    fill="currentColor"
                    d="M21.535 13.178a3.13 3.13 0 0 0-2.663-2.227 3.12 3.12 0 0 0-3.075 1.61 3.1 3.1 0 0 0-.389 1.625l-3.793.458c0-.09-.034-.18-.062-.27a4.7 4.7 0 0 0-1.147-1.967l4.863-4.536a3.119 3.119 0 0 0 4.234-4.2 3.13 3.13 0 0 0-1.268-1.295 3.119 3.119 0 0 0-3.924 4.668l-4.926 4.571a4.75 4.75 0 0 0-1.868-.618L8.58 8.17q.236-.03.465-.097a3.133 3.133 0 0 0 2.119-3.87 3.126 3.126 0 0 0-5.738-.632A3.126 3.126 0 0 0 6.662 7.81q.277.146.577.236l-1.126 2.98A4.774 4.774 0 1 0 8.322 20.3a4.79 4.79 0 0 0 3.432-4.363l3.988-.48a3.13 3.13 0 0 0 2.778 1.724c.296-.001.591-.043.875-.125a3.1 3.1 0 0 0 1.87-1.5c.4-.726.497-1.58.27-2.377m-6.356-8.912a1.79 1.79 0 0 1 1.618-.98A1.84 1.84 0 0 1 18.534 4.6a1.827 1.827 0 0 1-2.633 2.084 1.827 1.827 0 0 1-.694-2.48zM6.412 5.572A1.82 1.82 0 0 1 9.354 3.68a1.827 1.827 0 0 1-.677 3.128 1.834 1.834 0 0 1-2.265-1.236m3.626 11.81a3.47 3.47 0 0 1-2.084 1.666 3.473 3.473 0 0 1-4.029-5.008 3.47 3.47 0 0 1 2.084-1.667c.316-.094.644-.14.973-.14a3.473 3.473 0 0 1 3.056 5.148m10.1-2.453a1.86 1.86 0 0 1-1.09.875 1.833 1.833 0 0 1-2.084-2.633 1.86 1.86 0 0 1 1.612-.951c.304 0 .603.079.868.229a1.82 1.82 0 0 1 .695 2.48"
                  ></path>
                </svg>
              }
              name={"explore-algorithm"}
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href={`/explore-models`}
              icon={
                <Image
                  src="/svg/Icon.svg"
                  alt="explore"
                  width={20}
                  height={20}
                />
              }
              name={"explore-models"}
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href="/manage-categories"
              icon={<MdList />}
              name={"manage categories"}
              minimize={minimizeSidebar}
            />
            <NavWrapper
              href="/settings"
              icon={<MdSettings />}
              name={"settings"}
              minimize={minimizeSidebar}
            />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
