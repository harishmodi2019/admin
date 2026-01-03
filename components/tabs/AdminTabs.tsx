import { AiOutlineUser } from "react-icons/ai";
import { MdPeople } from "react-icons/md";
import UserManagement from "@/components/UserManagement";
import ModalUploadRequest from "../ModalUploadRequest";
import AlgorithmUploadRequest from "../AlgorithmUploadRequest";

const AdminTabs = [
  {
    id: 1,
    name: "User Management",
    icon: <MdPeople />,
    component: <UserManagement />,
  },
  {
    id: 2,
    name: "ModalUploadRequest",
    icon: <MdPeople />,
    component: <ModalUploadRequest />,
  },
  {
    id: 3,
    name: "AlgorithmUploadRequest",
    icon: <MdPeople />,
    component: <AlgorithmUploadRequest />,
  },
];

export default AdminTabs;
