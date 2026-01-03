import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface modalState {
  modalId: number | null;
  isDropdownModalOpen: boolean;
}

const initialState: modalState = {
  modalId: null,
  isDropdownModalOpen: false,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    setModalID: (state, action: PayloadAction<modalState["modalId"]>) => {
      state.modalId = action.payload;
    },
    setIsDropdownModalOpen: (
      state,
      action: PayloadAction<modalState["isDropdownModalOpen"]>,
    ) => {
      state.isDropdownModalOpen = action.payload;
    },
  },
});

export default modalSlice.reducer;
export const { setModalID, setIsDropdownModalOpen } = modalSlice.actions;

export const ModalId = (state: RootState) => state.modal.modalId;
export const isDropdownModalOpen = (state: RootState) =>
  state.modal.isDropdownModalOpen;
