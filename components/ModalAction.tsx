import { useSelector, useDispatch } from "react-redux";
import {
  isModalDetailsOpen,
  modalDetailsData,
  setIsModalDetailsOpen,
  setModalActionType,
  modalActionType,
} from "@/redux/features/ModalDetails";
import ModalWrapper from "./Modalwrapper";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FC } from "react";

interface ModalActionProps {
  isOpen: boolean;
  onClose: () => void;
  actionType: string | null;
  modelDetails: ModalData;
  clearForm?: () => void;
}

const ModalAction: FC<ModalActionProps> = () => {
  const open = useSelector(isModalDetailsOpen);
  const modelData = useSelector(modalDetailsData);
  const dispatch = useDispatch();
  const actionType = useSelector(modalActionType);

  const closeModal = () => {
    dispatch(setIsModalDetailsOpen(false));
    dispatch(setModalActionType(null));
  };

  return (
    <ModalWrapper open={open} setOpen={closeModal}>
      <div className="flex gap-6">
        <h2 className="font-poppins text-[25px] font-normal">
          This action will {actionType} their model.
        </h2>
        <IoIosCloseCircleOutline
          className="h-6 w-6"
          onClick={() => dispatch(setIsModalDetailsOpen(false))}
        />
      </div>
      {modelData && (
        <div className="mt-5 flex flex-col gap-4 rounded-[14px] border-[1px] border-[#F5F5F51F] py-4 text-white">
          <h3 className="border-b border-[#F5F5F51F] px-4 py-3 font-poppins text-[14px] font-medium">
            {modelData.modelName}
          </h3>
          <p className="text-gray-300 mt-2 flex flex-col gap-2 px-4 text-sm">
            {modelData.algorithm}
            <br />
            <p className="text-[#A2A2A2]">Description:</p> YOLOv8 is a
            state-of-the -art object detection and image
            <br /> segmentation model...
          </p>
          <p className="px-4 text-[#A2A2A2]">
            Dataset File Name :{modelData.dataset}
          </p>
        </div>
      )}
      <div className="mt-4 flex justify-center gap-5">
        <button className="rounded-[8px] border-[1px] border-[#627EE4] px-4 py-2 font-poppins text-[16px] font-normal">
          cancel
        </button>
        <button className="bg:custom_blue rounded-[8px] border-[1px] bg-[#627EE4] px-4 py-2 font-poppins text-[16px] font-normal">
          Yes,{actionType}
        </button>
      </div>
    </ModalWrapper>
  );
};

export default ModalAction;
