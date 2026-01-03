import { AiFillCheckCircle, AiFillLock } from "react-icons/ai";
import { MdOutlineCameraAlt } from "react-icons/md";
import { BsDatabase } from "react-icons/bs";

const UserTabs = [
  {
    id: 1,
    name: "Published Models",
    icon: <AiFillCheckCircle />,
  },

  {
    id: 2,
    name: "Private Models",
    icon: <AiFillLock />,
  },
  {
    id: 3,
    name: "Dataset",
    icon: <BsDatabase />,
  },

  {
    id: 4,
    name: "Data Capture",
    icon: <MdOutlineCameraAlt />,
  },
];

export default UserTabs;
