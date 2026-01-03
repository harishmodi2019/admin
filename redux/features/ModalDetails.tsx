import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface ModalDetailsState {
  isModalDetailsOpen: boolean;
  modalData: ModalData | null;
  actionType: string | null;
}

const initialState: ModalDetailsState = {
  isModalDetailsOpen: false,
  modalData: null,
  actionType: null,
};

const ModalDetailsSlice = createSlice({
  name: "modalDetails",
  initialState,
  reducers: {
    setIsModalDetailsOpen: (
      state,
      action: PayloadAction<ModalDetailsState["isModalDetailsOpen"]>,
    ) => {
      state.isModalDetailsOpen = action.payload;
    },
    setModalData: (state, action: PayloadAction<ModalData | null>) => {
      state.modalData = action.payload;
    },
    setModalActionType: (
      state,
      action: PayloadAction<"approve" | "reject" | null>,
    ) => {
      state.actionType = action.payload;
    },
  },
});

export default ModalDetailsSlice.reducer;
export const { setIsModalDetailsOpen, setModalData, setModalActionType } =
  ModalDetailsSlice.actions;
export const isModalDetailsOpen = (state: RootState) =>
  state.modalDetails.isModalDetailsOpen;
export const modalDetailsData = (state: RootState) =>
  state.modalDetails.modalData;
export const modalActionType = (state: RootState) =>
  state.modalDetails.actionType;
