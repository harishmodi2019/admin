"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import RejectAccountModal from "../components/RejectAccountModal";
import {
  setIsRejectionModalOpen,
  setRejectionType,
  setSelectedUser,
} from "@/redux/features/AccountRejectionSlice";
import Image from "next/image";
import UserTabs from "./tabs/UserTabs";
import { useDispatch } from "react-redux";

type FormValues = {
  username: string;
  email: string;
  institute: number;
  location: string;
};

const userData = {
  name: "Rahul Singh",
  email: "example@gmail.com",
  dateAdded: "Febuary 20,2025",
  institute: "AKM Institute Name",
  location: "Ahmedabad",
  status: "Pending",
};

const ProfileDetails = () => {
  const [edit, setEdit] = useState(false);
  const [changePassword, setChangePassword] = useState(false);
  const dispatch = useDispatch();

  const handleReject = () => {
    dispatch(setIsRejectionModalOpen(true));
    dispatch(setRejectionType("reject"));
    dispatch(setSelectedUser(userData));
  };

  const handleDeactive = () => {
    dispatch(setIsRejectionModalOpen(true));
    dispatch(setRejectionType("deactive"));
    dispatch(setSelectedUser(userData));
  };

  const handleApprove = () => {
    dispatch(setIsRejectionModalOpen(true));
    dispatch(setRejectionType("approve"));
    dispatch(setSelectedUser(userData));
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {};

  return (
    <>
      <div className="p-4">
        <form>
          <div className="flex flex-col justify-between rounded-[12px] bg-secondary p-2">
            <div className="flex justify-between px-4 pt-4">
              <Image
                src="/svg/direction.svg"
                alt="arrow"
                width={20}
                height={20}
              />
              <button
                type="button"
                className="rounded-[8px] bg-[#D95763] p-[10px] font-inter text-[12px] font-semibold"
                onClick={handleDeactive}
              >
                Deactivate Profile
              </button>
            </div>
            <div className="grid w-full grid-cols-[0.25fr_1.75fr] p-2">
              <div className="group relative my-10 h-44 w-44 rounded-full">
                <img
                  src="/profile.png"
                  alt="avatar"
                  height={100}
                  width={100}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div className="grid w-full grid-rows-2 p-4 font-publicSans text-[14px] font-semibold">
                <div className="grid grid-cols-3 items-center text-left">
                  <p>Full Name: Rahul Singh</p>
                  <p>Email: example@gmail.com</p>
                  <p>Date Added: February 20, 2025</p>
                </div>

                <div className="grid grid-cols-3 items-start font-publicSans text-[14px] font-semibold">
                  <p>Institute Name: AKM Institute Name</p>
                  <p>Location: Ahmedabad</p>
                  <p>Account Status: Pending</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 px-4 pb-4">
              <button
                type="button"
                className="rounded-md border-[1px] border-[#D95763] px-[20px] py-[10px] font-inter text-[12px] font-bold text-[#D95763]"
                onClick={handleReject}
              >
                Reject account
              </button>
              <button
                type="button"
                className="rounded-md bg-custom_blue px-[20px] py-[10px] font-inter text-[12px] font-bold text-white"
                onClick={handleApprove}
              >
                Approve account
              </button>
            </div>
          </div>
        </form>

        <div className="mt-4 grid grid-cols-4 justify-items-center bg-secondary px-4 py-4">
          {UserTabs.map((tab, index) => (
            <div key={index} className="flex items-center gap-4">
              {tab.icon}
              {tab.name}
            </div>
          ))}
        </div>
      </div>

      <RejectAccountModal />
    </>
  );
};

export default ProfileDetails;
