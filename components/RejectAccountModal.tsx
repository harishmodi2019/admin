"use client";

import { FC } from "react";
import { useSelector, useDispatch } from "react-redux";
import ModelWrapper from "./Modalwrapper";
import {
  isRejectionModalOpen,
  getRejectionType,
  getSelectedUser,
  setIsRejectionModalOpen,
} from "@/redux/features/AccountRejectionSlice";
import { IoMdCloseCircleOutline } from "react-icons/io";

const RejectAccountModal: FC = () => {
  const dispatch = useDispatch();

  const open = useSelector(isRejectionModalOpen);
  const rejectionType = useSelector(getRejectionType);
  const selectedUser = useSelector(getSelectedUser);
  const handleClose = () => {
    dispatch(setIsRejectionModalOpen(false));
  };

  const handleConfirm = () => {
    // Call API or dispatch rejection logic here
    console.log(`${rejectionType} user:`, selectedUser);
    dispatch(setIsRejectionModalOpen(false));
  };

  const actionLableMap = {
    reject: "Reject",
    deactive: "Deactive",
    approve: "approve",
  };

  const buttonColorMap = {
    reject: "bg-custom_red hover:bg-red-700",
    deactive: "bg-custom_red hover:bg-yellow-700",
    approve: "bg-custom_blue hover:bg-blue-700",
  };

  const actionLabel = actionLableMap[rejectionType!];
  const buttonColor = buttonColorMap[rejectionType!];

  return (
    <ModelWrapper open={open} setOpen={handleClose}>
      <div className="flex min-w-[800px] flex-col gap-6 py-4">
        <div className="flex justify-between">
          <h2 className="font-poppins text-[25px] font-normal">
            Are you sure you want to {actionLabel} this account?
          </h2>
          <IoMdCloseCircleOutline
            onClick={() => dispatch(setIsRejectionModalOpen(false))}
            className="h-8 w-8"
          />
        </div>

        {selectedUser && (
          <div className="overflow-x-auto rounded-md bg-[#141427] p-4 text-sm text-white shadow-inner">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="text-gray-300 border-gray-200 border-b-[1px] text-left font-poppins text-[14px] font-medium">
                  <th className="px-4 py-2">User Name</th>
                  <th className="px-4 py-2">Institute Name</th>
                  <th className="px-4 py-2">Date Added</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-4">{selectedUser.name}</td>
                  <td className="px-4 py-4">{selectedUser.institute}</td>
                  <td className="px-4 py-4">{selectedUser.dateAdded}</td>
                  <td className="px-4 py-4">{selectedUser.status}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 flex justify-center gap-4">
          <button
            className="hover:bg-gray-600 min-w-[167px] rounded-md border border-[1px] border-[#627EE4] px-4 py-2 text-sm text-white"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            className={`${buttonColor} min-w-[167px] rounded-md px-4 py-2 font-poppins text-sm font-normal text-white`}
            onClick={handleConfirm}
          >
            Yes, {actionLabel}
          </button>
        </div>
      </div>
    </ModelWrapper>
  );
};

export default RejectAccountModal;
