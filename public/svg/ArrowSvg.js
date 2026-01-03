import React from "react";

export const ArrowSvg = ({ rotate }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
      style={{
        transform: rotate && "rotate(-90deg)",
      }}
      className="transition-all duration-300"
    >
      <path
        fill="#fff"
        d="M9.807 16.976l-.743-.743 4.384-4.346-4.384-4.346.743-.743 5.09 5.09-5.09 5.088z"
      ></path>
    </svg>
  );
};

export default ArrowSvg;
