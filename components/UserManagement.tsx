"use client";
import { User } from "@/interfaces/user.interface";

import { FC, useState, useMemo } from "react";
import { FiSearch } from "react-icons/fi";
import Button from "./ui/Button";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsDropdownMenuOpen,
  setUserId,
  userId,
  isDropdownMenuOpen,
} from "@/redux/features/ActionSlice";
import {
  setIsAccountModalOpen,
  setUserData,
  setAccountActionType,
  isAccountModalOpen,
  AccountModalData,
  AccountActionType,
} from "@/redux/features/AccountActionSlice";
import DropdownMenu from "./DropDownMenu";
import UserSpecificModalDetails from "./UserSpecificprofileDetails";
interface UsersManagementProps {}

const dummyUsers: User[] = [
  {
    id: 1,
    email: "alice@example.com",
    full_name: "Alice Johnson",
    is_email_verified: true,
    profile_pic: "/profile.png",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_staff: false,
    admin: false,
    status: "Pending",
    is_approved: true,
    location: "New York",
    institutes: [],
    permission: [
      {
        id: 1,
        name: "Can View Dashboard",
        codename: "view_dashboard",
      },
    ],
    groups: [
      {
        id: 1,
        name: "Admins",
        permission: [
          {
            id: 2,
            name: "Can Edit Users",
            codename: "edit_users",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    email: "bob@example.com",
    full_name: "Bob Smith",
    is_email_verified: false,
    profile_pic: "/profile.png",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_staff: true,
    admin: false,
    is_approved: false,
    location: "Los Angeles",
    institutes: [],
    permission: [],
    groups: [],
    status: "Approved",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "bg-[rgba(255,189,46,0.2)] text-[#FFBD2E]";
    case "Approved":
      return "bg-[#1FCB4F]/20 text-[#1FCB4F]";
    default:
      return "bg-gray-600 text-white";
    case "Deactive":
      return "bg-[rgba(225,70,64,0.2)] text-[#E14640]";
  }
};

const UsersManagement: FC<UsersManagementProps> = ({}) => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const userid = useSelector(userId);
  const dropdownVisible = useSelector(isDropdownMenuOpen);
  const IsUserModalOpen = useSelector(isAccountModalOpen);

  const userDetails = useSelector(AccountModalData);

  const actionType = useSelector(AccountActionType);

  const filteredUsers = useMemo(() => {
    return dummyUsers.filter((user) =>
      user.full_name.toLocaleLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  const handleApprove = (user: User) => {
    dispatch(setAccountActionType("approve"));
    dispatch(setIsAccountModalOpen(true));
    dispatch(setUserData(user));
  };

  const handleReject = (user: User) => {
    dispatch(setAccountActionType("reject"));
    dispatch(setUserData(user));
    dispatch(setIsAccountModalOpen(true));
  };

  const handleDropdownToggle = (id: number) => {
    if (userid === id && dropdownVisible) {
      dispatch(setIsDropdownMenuOpen(false));
    } else {
      dispatch(setUserId(id));
      dispatch(setIsDropdownMenuOpen(true));
    }
  };

  const UserList = () => {
    return filteredUsers?.map((user: User) => (
      <div
        key={user.id}
        className="grid min-w-[700px] grid-cols-6 items-center gap-4 rounded-md bg-transparent p-3 text-sm shadow-sm"
      >
        <div className="col-span-2 flex items-center gap-3">
          <Image
            src="/profile.png"
            alt="profile"
            width={50}
            height={50}
            className="rounded-full"
          />
          <span> {user.full_name}</span>
        </div>
        <div className="col-span-1">N/A</div>
        <div className="col-span-1">
          {new Date(user.created_at).toLocaleDateString()}
        </div>
        <div
          className={`flex justify-center rounded-md px-3 py-2 text-xs font-semibold ${getStatusColor(
            user.status,
          )}`}
        >
          {user.status}
        </div>

        <div>
          <Button
            type="button"
            variant="submit"
            className="p-1 text-xs sm:px-4 sm:py-2 sm:text-base"
            onClick={() => handleDropdownToggle(user.id)}
          >
            Action
          </Button>
          {userid === user.id && dropdownVisible && (
            <DropdownMenu
              options={["approve", "reject"]}
              handleApprove={() => handleApprove(user)}
              handleReject={() => handleReject(user)}
            />
          )}
        </div>
      </div>
    ));
  };

  return (
    <div className="flex h-full flex-col space-y-8 bg-secondary p-4">
      <div className="text-[background: #747474; ] relative w-full font-poppins text-[16px] font-normal">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border-[1px] border-[#404052] bg-transparent p-3 outline-none"
        />
        <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 transform text-2xl" />
      </div>

      <div className="w-full overflow-x-auto">
        <div className="min-w-[700px] space-y-2">
          <div className="grid grid-cols-6 gap-4 rounded-md border p-4 font-poppins text-[14px] text-sm font-medium text-[#B0B4B7]">
            <div className="col-span-2">User Name</div>
            <div className="col-span-1">Institute Name</div>
            <div className="col-span-1">Date Added</div>
            <div className="col-span-1">Account Status</div>
            <div className="col-span-1">Profile Verify</div>
          </div>
        </div>

        <div className="h-full space-y-2">
          <UserList />
        </div>
      </div>
      {IsUserModalOpen && userDetails && (
        <UserSpecificModalDetails
          isOpen={IsUserModalOpen}
          onClose={() => dispatch(setIsAccountModalOpen(false))}
          clearForm={() => {}}
          userDetails={userDetails}
          actionType={actionType}
        />
      )}
    </div>
  );
};

export default UsersManagement;
