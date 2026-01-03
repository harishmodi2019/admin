"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";

interface AlgorthimData {
  id: number;
  modelName: string;
  algorithm: string;
  dataset: string;
  dateAdded: string;
  status: "Pending" | "Approved";
}

const mockData: AlgorthimData[] = [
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

const AlgorithmUploadRequest = () => {
  const [search, setSearch] = useState("");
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
      <div className="mt-6 overflow-x-auto rounded-lg p-4 shadow-md">
        <table className="min-w-full table-auto text-left font-poppins text-sm">
          <thead>
            <tr className="text-gray-300 border-[1px] border-[#404052]">
              <th className="px-4 py-2">Algorithm Name</th>
              <th className="px-4 py-2">Algorithm Used</th>
              <th className="px-4 py-2">Dataset Used</th>
              <th className="px-4 py-2">Date Added</th>
              <th className="px-4 py-2">Model Status</th>
              <th className="px-4 py-2">Action</th>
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
                <td className="px-4 py-4">
                  <button className="rounded-md bg-blue-500 px-4 py-1 text-sm text-white hover:bg-blue-600">
                    Action
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlgorithmUploadRequest;
