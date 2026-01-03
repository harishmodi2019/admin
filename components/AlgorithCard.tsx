import RocketSvg from "@/public/svg/RocketSvg";
import Link from "next/link";
import { FC } from "react";
import Icon from "./Icons/Icon";

interface Accuracy {
  id: number;
  created_at: string;
  modified_at: string;
  algorithm_id: number;
  model_id: number;
  metric: string;
  percentage: number;
}

interface Section {
  id: number;
  created_at: string;
  modified_at: string;
  title: string;
  description: string;
  algorithm_id: number;
  model_id: number;
}

interface AlgorithmCardProps {
  id: number;
  created_at: string;
  modified_at: string;
  title: string;
  route?: string;
  sections: Section[];
}

const AlgorithmCard: FC<AlgorithmCardProps> = ({
  title,
  created_at,
  route,
  sections,
}) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border-[1px] border-[#F5F5F51F] bg-secondary text-sm text-[#CCCACA]">
      <div className="relative flex items-center justify-between gap-4 border-b-[1px] border-[#F5F5F51F] p-3">
        <Icon name="algorithm" />
        <h1 className="flex-1 truncate text-sm text-[#EBEBFF] lg:text-base 2xl:text-xl">
          {title}
        </h1>
        <div className="relative">
          <RocketSvg />
          <div className="absolute bottom-0 left-0 rounded-full border-[1px] border-white bg-green-500 p-1"></div>
        </div>
      </div>
      <div className="flex-1 space-y-2 border-b-[1px] border-[#F5F5F51F] p-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill="#fff"
                    d="M19.562 12.212A3.13 3.13 0 0 0 16.9 9.985a3.12 3.12 0 0 0-3.075 1.609 3.1 3.1 0 0 0-.389 1.626l-3.792.458c0-.09-.035-.18-.063-.27a4.7 4.7 0 0 0-1.146-1.967l4.863-4.536a3.12 3.12 0 0 0 4.233-4.2 3.13 3.13 0 0 0-1.267-1.295 3.12 3.12 0 0 0-3.925 4.668L7.413 10.65a4.75 4.75 0 0 0-1.869-.618l1.063-2.827q.236-.03.465-.098a3.133 3.133 0 0 0 2.12-3.869 3.126 3.126 0 0 0-5.739-.632A3.126 3.126 0 0 0 4.69 6.843q.277.146.576.236l-1.125 2.98a4.772 4.772 0 1 0 4.622 7.64 4.8 4.8 0 0 0 1.019-2.729l3.987-.48a3.13 3.13 0 0 0 2.779 1.724q.446-.002.875-.125a3.1 3.1 0 0 0 1.869-1.501c.4-.725.497-1.58.27-2.376M13.206 3.3a1.79 1.79 0 0 1 1.619-.98 1.84 1.84 0 0 1 1.736 1.313 1.826 1.826 0 0 1-2.632 2.084 1.827 1.827 0 0 1-.695-2.48zM4.44 4.606A1.82 1.82 0 0 1 7.38 2.714a1.827 1.827 0 0 1-.677 3.128A1.834 1.834 0 0 1 4.44 4.606m3.626 11.809a3.47 3.47 0 0 1-2.084 1.667 3.473 3.473 0 0 1-4.03-5.008 3.47 3.47 0 0 1 2.085-1.668c.315-.093.643-.14.972-.139a3.473 3.473 0 0 1 3.057 5.148m10.1-2.452a1.86 1.86 0 0 1-1.09.875 1.833 1.833 0 0 1-2.085-2.633 1.86 1.86 0 0 1 1.612-.951c.304 0 .604.079.868.229a1.82 1.82 0 0 1 .695 2.48"
                  ></path>
                </svg>
              </div>
              {sections && (
                <h1 className="line-clamp-1 text-lg">{sections[0]?.title}</h1>
              )}
            </div>
          </div>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="21"
              fill="none"
              viewBox="0 0 22 21"
            >
              <rect
                width="20.379"
                height="20.379"
                x="0.675"
                y="0.022"
                fill="#fff"
                rx="10.19"
              ></rect>
              <path
                fill="url(#paint0_linear_3933_24561)"
                d="m11.108 7.496-.002 1.832c.008 2.5-2.016 4.539-4.488 4.535a4.4 4.4 0 0 1-2.601-.83c1.3 2.355 3.794 3.946 6.628 3.949 4.117-.002 7.52-3.38 7.583-7.532v-.018c.003-.095-.002-1.866.003-1.944-.006-1.97-1.605-3.59-3.56-3.586-1.964-.003-3.57 1.607-3.563 3.594"
              ></path>
              <path
                fill="#0B23A9"
                d="M6.614 5.745c-1.963 0-3.56 1.61-3.56 3.588s1.597 3.587 3.56 3.587 3.56-1.61 3.56-3.587c0-1.979-1.597-3.588-3.56-3.588"
              ></path>
              <defs>
                <linearGradient
                  id="paint0_linear_3933_24561"
                  x1="7.35"
                  x2="15.569"
                  y1="16.857"
                  y2="7.823"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#09DBF0"></stop>
                  <stop offset="1" stopColor="#0B23A9"></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        {sections && (
          <div
            className="text-md line-clamp-2"
            dangerouslySetInnerHTML={{
              __html: sections[0]?.description,
            }}
          ></div>
        )}
      </div>
      <div className="flex items-center justify-between p-3">
        <div>
          <span className="text-sm">Created Date:</span>
          <span> {new Date(created_at).toLocaleDateString()}</span>
        </div>
        {route && (
          <Link href={route} className="rounded-md bg-custom_blue px-4 py-1">
            Open
          </Link>
        )}
      </div>
    </div>
  );
};

export default AlgorithmCard;
