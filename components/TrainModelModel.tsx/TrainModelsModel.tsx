"use client";

import { Dispatch, FC, SetStateAction, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { IoMdCloseCircleOutline } from "react-icons/io";
import ModelWrapper from "@/components/Modalwrapper";
import Button from "../ui/Button";
import FieldContainer from "../ui/FieldContainer";
import Input from "../ui/Input";
import Label from "../ui/Label";
import Select from "../ui/Select";

interface TrainModelsModelProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  model_id: number;
}

interface FormData {
  dataset_id: number;
  dataset_folder_id: number;
  algorithm_id: number;
  epochs: number;
  batch_size: number;
}

const dummyDatasets = [
  { id: 1, name: "Dataset A" },
  { id: 2, name: "Dataset B" },
];

const dummyFolders: Record<number, { id: number; name: string }[]> = {
  1: [
    { id: 101, name: "Folder A1" },
    { id: 102, name: "Folder A2" },
  ],
  2: [
    { id: 201, name: "Folder B1" },
    { id: 202, name: "Folder B2" },
  ],
};

const dummyAlgorithms = [
  { id: 1, title: "Random Forest" },
  { id: 2, title: "Neural Network" },
];

const TrainModelsModel: FC<TrainModelsModelProps> = ({
  open,
  setOpen,
  model_id,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormData>();

  const [selectedDatasetId, setSelectedDatasetId] = useState<number | null>(
    null,
  );

  const folders =
    selectedDatasetId !== null ? dummyFolders[selectedDatasetId] || [] : [];

  const handleClose = () => {
    setOpen(false);
    reset();
  };

  const onSubmit: SubmitHandler<FormData> = async (formData) => {
    console.log("🧪 Submitting mock training config:", {
      ...formData,
      model_id,
    });

    toast.success("Model training (mock) started!");
    handleClose();
  };

  return (
    <ModelWrapper open={open} setOpen={handleClose} clearForm={reset}>
      <div className="flex w-full items-center justify-between">
        <h1>Add Model Training Configuration</h1>
        <button type="button" onClick={handleClose}>
          <IoMdCloseCircleOutline className="text-2xl" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="my-6 space-y-6">
        {/* Dataset Select */}
        <FieldContainer>
          <Label htmlFor="dataset_id">Select Dataset</Label>
          <Select
            {...register("dataset_id", {
              required: "Dataset is required",
              onChange: (e) =>
                setSelectedDatasetId(Number(e.target.value) || null),
            })}
          >
            <option value="">-- Select Dataset --</option>
            {dummyDatasets.map((dataset) => (
              <option key={dataset.id} value={dataset.id}>
                {dataset.name}
              </option>
            ))}
          </Select>
          {errors.dataset_id && (
            <p className="mt-1 text-sm text-red-500">
              {errors.dataset_id.message}
            </p>
          )}
        </FieldContainer>

        {/* Folder Select */}
        <FieldContainer>
          <Label htmlFor="dataset_folder_id">Select Dataset Folder</Label>
          <Select
            {...register("dataset_folder_id", {
              required: "Folder is required",
            })}
          >
            <option value="">-- Select Folder --</option>
            {folders.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </Select>
          {errors.dataset_folder_id && (
            <p className="mt-1 text-sm text-red-500">
              {errors.dataset_folder_id.message}
            </p>
          )}
        </FieldContainer>

        <FieldContainer>
          <Label htmlFor="algorithm_id">Select Algorithm</Label>
          <Select
            {...register("algorithm_id", {
              required: "Algorithm is required",
            })}
          >
            <option value="">-- Select Algorithm --</option>
            {dummyAlgorithms.map((algorithm) => (
              <option key={algorithm.id} value={algorithm.id}>
                {algorithm.title}
              </option>
            ))}
          </Select>
          {errors.algorithm_id && (
            <p className="mt-1 text-sm text-red-500">
              {errors.algorithm_id.message}
            </p>
          )}
        </FieldContainer>

        <FieldContainer>
          <Label htmlFor="epochs">Epochs</Label>
          <Input
            type="number"
            {...register("epochs", { required: "Epochs are required" })}
            placeholder="Enter epochs"
          />
          {errors.epochs && (
            <p className="mt-1 text-sm text-red-500">{errors.epochs.message}</p>
          )}
        </FieldContainer>

        <FieldContainer>
          <Label htmlFor="batch_size">Batch Size</Label>
          <Input
            type="number"
            {...register("batch_size", {
              required: "Batch size is required",
            })}
            placeholder="Enter batch size"
          />
          {errors.batch_size && (
            <p className="mt-1 text-sm text-red-500">
              {errors.batch_size.message}
            </p>
          )}
        </FieldContainer>

        <div className="flex w-full items-center justify-center">
          <Button variant="submit" type="submit">
            Start Training
          </Button>
        </div>
      </form>
    </ModelWrapper>
  );
};

export default TrainModelsModel;
