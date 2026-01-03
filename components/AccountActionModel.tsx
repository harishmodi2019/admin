import { FC } from "react";
import ModalWrapper from "./Modalwrapper";
import Button from "./ui/Button";
import Image from "next/image";
import {
  setIsAccountModalOpen,
  IsAccountModalOpen,
} from "@/redux/features/AccountActionSlice";
import { useDispatch, useSelector } from "react-redux";

interface AccountActionModalProps {}

const AccountActionModal: FC<AccountActionModalProps> = ({}) => {
  const open = useSelector(IsAccountModalOpen);
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(setIsAccountModalOpen(false));
  };

  const handleApprove = () => {
    dispatch(setIsAccountModalOpen(false));
  };

  const user = {
    name: "John Doe",
    institute: "Harvard University",
    dateAdded: "2024-12-01",
    avatarUrl: "/images/avatar-placeholder.png",
  };

  return (
    <ModalWrapper open={open} setOpen={handleClose}>
      <div className="w-full max-w-xl rounded-xl bg-[#12102A] p-6 text-white shadow-xl">
        <h2 className="mb-6 text-lg font-semibold">
          This action will activate their account.
        </h2>

        <div className="text-gray-400 grid grid-cols-3 rounded-t-md bg-[#1A1832] px-4 py-3 text-sm font-medium">
          <div>User Name</div>
          <div>Institute Name</div>
          <div>Date Added</div>
        </div>

        <div className="grid grid-cols-3 items-center rounded-b-md bg-[#1A1832] px-4 py-4">
          <div className="flex items-center space-x-3">
            <Image
              src={user.avatarUrl}
              alt={user.name}
              width={32}
              height={32}
              className="rounded-full"
            />
            <span className="font-medium">{user.name}</span>
          </div>
          <div>{user.institute}</div>
          <div className="text-gray-300 text-sm">{user.dateAdded}</div>
        </div>

        <div className="mt-6 flex justify-center space-x-4">
          <Button
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-black"
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button onClick={handleApprove} className="bg-[#597EFF] text-white">
            Yes, Approve
          </Button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default AccountActionModal;
