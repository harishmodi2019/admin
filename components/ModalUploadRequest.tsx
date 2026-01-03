"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import {
  setIsDropdownModalOpen,
  setModalID,
  ModalId,
  isDropdownModalOpen,
} from "@/redux/features/ModalSlice";
import {
  modalDetailsData,
  modalActionType,
} from "@/redux/features/ModalDetails";

import { useSelector, useDispatch } from "react-redux";
import DropdownModalMenu from "./DropdownModal";
import {
  setIsModalDetailsOpen,
  setModalData,
  setModalActionType,
  isModalDetailsOpen,
} from "@/redux/features/ModalDetails";
import ModalAction from "./ModalAction";

interface ModelData {
  id: number;
  modelName: string;
  algorithm: string;
  dataset: string;
  dateAdded: string;
  status: "Pending" | "Approved";
}

const mockData: ModelData[] = [
  {
    id: 1,
    modelName: "State of the art object d...",
    algorithm: "YOLO V8",
    dataset: "Dataset name",
    dateAdded: "February 20, 2025",
    status: "Pending",
  },
  {
    id: 2,
    modelName: "State of the art object d...",
    algorithm: "YOLO V8",
    dataset: "Dataset name",
    dateAdded: "February 20, 2025",
    status: "Pending",
  },
  {
    id: 3,
    modelName: "State of the art object d...",
    algorithm: "YOLO V8",
    dataset: "Dataset name",
    dateAdded: "February 20, 2025",
    status: "Approved",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "bg-yellow-700 text-yellow-300";
    case "Approved":
      return "bg-green-800 text-green-300";
    default:
      return "bg-gray-600 text-white";
  }
};

const ModalUploadRequest = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const modalId = useSelector(ModalId);
  const dropdownVisible = useSelector(isDropdownModalOpen);
  const modalIsOpen = useSelector(isModalDetailsOpen);
  const modalDetails = useSelector(modalDetailsData);
  const actionType = useSelector(modalActionType);

  const handleDropdownToggle = (id: number) => {
    if (modalId === id && dropdownVisible) {
      dispatch(setIsDropdownModalOpen(false));
    } else {
      dispatch(setModalID(id));
      dispatch(setIsDropdownModalOpen(true));
    }
  };

  const handleApprove = (model: ModelData) => {
    dispatch(setModalData(model));
    dispatch(setModalActionType("approve"));
    dispatch(setIsModalDetailsOpen(true));
  };

  const handleReject = (model: ModelData) => {
    dispatch(setModalData(model));
    dispatch(setModalActionType("reject"));
    dispatch(setIsModalDetailsOpen(true));
  };
  return (
    <div className="p-6 text-white">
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
      <div className="mt-6 overflow-x-auto rounded-lg py-4 shadow-md">
        <table className="min-w-full table-auto text-left font-poppins text-sm">
          <thead>
            <tr className="text-gray-300 border-gray-600 w-full rounded-md border-[1px] border-[#404052] p-4">
              <th className="px-4 py-3">Model Name</th>
              <th className="px-4 py-3">Algorithm Used</th>
              <th className="px-4 py-3">Dataset Used</th>
              <th className="px-4 py-3">Date Added</th>
              <th className="px-4 py-3">Model Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((model) => (
              <tr key={model.id}>
                <td className="px-4 py-4">{model.modelName}</td>
                <td className="px-4 py-4">{model.algorithm}</td>
                <td className="px-4 py-4">{model.dataset}</td>
                <td className="px-4 py-4">{model.dateAdded}</td>
                <td className="px-4 py-4">
                  <span
                    className={`rounded px-3 py-1 text-xs font-semibold ${getStatusColor(
                      model.status,
                    )}`}
                  >
                    {model.status}
                  </span>
                </td>
                <td className="relative px-4 py-4">
                  <div className="relative inline-block">
                    <button
                      className="rounded-md bg-blue-500 px-4 py-1 text-sm text-white hover:bg-blue-600"
                      onClick={() => handleDropdownToggle(model.id)}
                    >
                      Action
                    </button>

                    {modalId === model.id && dropdownVisible && (
                      <DropdownModalMenu
                        options={["approve", "reject"]}
                        handleapprove={() => handleApprove(model)}
                        handlereject={() => handleReject(model)}
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modalIsOpen && modalDetails && (
        <ModalAction
          isOpen={modalIsOpen}
          onClose={() => {
            dispatch(setIsModalDetailsOpen(false));
          }}
          actionType={actionType}
          modelDetails={modalDetails}
          clearForm={() => {}}
        />
      )}
    </div>
  );
};

export default ModalUploadRequest;
