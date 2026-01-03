import { useSelector, useDispatch } from "react-redux";
import {
  isAccountModalOpen,
  AccountModalData,
  setAccountActionType,
  AccountActionType,
  setIsAccountModalOpen,
} from "@/redux/features/AccountActionSlice";
import ModalWrapper from "./Modalwrapper";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Image from "next/image";
import { FC } from "react";
import { User } from "@/interfaces/user.interface"; // Don't forget this

interface UserSpecificModalDetails {
  isOpen: boolean;
  onClose: () => void;
  actionType: string | null;
  userDetails: User;
  clearForm?: () => void;
}

const UserSpecificprofileDetails: FC<UserSpecificModalDetails> = ({
  isOpen,
  onClose,
  actionType,
  userDetails,
}) => {
  const dispatch = useDispatch();

  const closeModal = () => {
    dispatch(setAccountActionType(null));
    dispatch(setIsAccountModalOpen(false));
    onClose();
  };

  const handleConfirm = () => {
    console.log(`${actionType} confirmed for`, userDetails?.email);
    closeModal();
  };

  if (!userDetails) return null;

  return (
    <ModalWrapper open={isOpen} setOpen={closeModal}>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-poppins text-xl font-semibold capitalize">
            This action will {actionType} their account?
          </h2>
          <IoIosCloseCircleOutline
            className="text-gray-500 h-6 w-6 cursor-pointer"
            onClick={closeModal}
          />
        </div>

        <table className="border-gray-200 mb-4 w-full border-b text-left">
          <thead>
            <tr className="text-gray-500 text-sm uppercase">
              <th className="py-2">User Name</th>
              <th className="py-2">Institute Name</th>
              <th className="py-2">Date Added</th>
            </tr>
          </thead>
          <tbody>
            <tr className="text-gray-700 text-sm">
              <td className="py-2">
                <Image
                  src={userDetails.profile_pic || "/profile.png"}
                  alt="User"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              </td>
              <td className="py-2 font-medium">{userDetails.full_name}</td>
              <td className="py-2">{userDetails.institutes || "N/A"}</td>
              <td className="py-2">{userDetails.created_at || "N/A"}</td>
            </tr>
          </tbody>
        </table>

        <div className="flex justify-end gap-4 pt-2">
          <button
            onClick={closeModal}
            className="border-gray-400 rounded-md border px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className={`rounded-md px-4 py-2 text-sm text-white ${
              actionType === "approve" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            Yes, {actionType}
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default UserSpecificprofileDetails;
