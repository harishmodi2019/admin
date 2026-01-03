import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface ActionState {
  userId: number | null;
  isDropdownMenuOpen: boolean;
}

const initialState: ActionState = {
  isDropdownMenuOpen: false,
  userId: null,
};

const ActionSlice = createSlice({
  name: "action",
  initialState,
  reducers: {
    setUserId: (state, action: PayloadAction<ActionState["userId"]>) => {
      state.userId = action.payload;
    },

    setIsDropdownMenuOpen: (
      state,
      action: PayloadAction<ActionState["isDropdownMenuOpen"]>,
    ) => {
      state.isDropdownMenuOpen = action.payload;
    },
  },
});

export default ActionSlice.reducer;
export const { setUserId, setIsDropdownMenuOpen } = ActionSlice.actions;
export const isDropdownMenuOpen = (state: RootState) =>
  state.action.isDropdownMenuOpen;
export const userId = (state: RootState) => state.action.userId;
