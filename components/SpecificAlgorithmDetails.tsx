"use client";
import { FC, ReactNode, useState } from "react";

interface Section {
  id: number;
  title: string;
  description: string;
}

interface UserProfile {
  name: string;
  image: ReactNode;
}

interface SpecificModelDetailsProps {
  id: number;
  blogTitle: string;
  icon: ReactNode;
  section: Section[];
  userProfile: UserProfile;
}

const SpecificAlgorithmDetails: FC<SpecificModelDetailsProps> = ({
  id,
  blogTitle,
  icon,
  section,
  userProfile,
}) => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleClick = (id: number) => {
    setActiveId(id);
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="grid w-full gap-4 xl:grid-cols-[0.55fr_1.45fr] 2xl:gap-10 2xl:gap-8">
      <div>
        <div className="flex min-h-[129px] w-full flex-col place-items-center gap-5 rounded-[10px] bg-custom_blue p-[10px] 2xl:min-w-[340px]">
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-white shadow-md">
            {userProfile.image}
          </div>
          <span className="font-medium text-white">{userProfile.name}</span>
        </div>
        <div className="mt-5 flex flex-col gap-4 p-2">
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex flex-col gap-3 font-poppins text-sm font-normal text-[#A2A2A2]">
              {section.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => handleClick(sec.id)}
                  className={`px-4 py-2 text-left transition-colors duration-200 ${
                    activeId === sec.id
                      ? "-white-400 border-l-[3px] bg-[#1E1E2F] text-white"
                      : ""
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col justify-start gap-5 sm:space-x-2">
        <h1 className="text-base font-bold sm:text-xl">{blogTitle}</h1>

        {icon}

        <div>
          {section.map((sec) => (
            <div
              key={sec.id}
              id={`section-${sec.id}`}
              className="bg-gray-100 flex flex-col gap-5 rounded py-4 sm:px-4"
            >
              <h2 className="font-raleway text-base font-bold sm:text-2xl">
                {sec.title}
              </h2>
              <p className="font-poppins text-sm font-normal text-[#EBEBFF] sm:text-[18px]">
                {sec.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecificAlgorithmDetails;
