import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface SidebarState {
  minimizeSidebar: boolean;
}

const initialState: SidebarState = {
  minimizeSidebar: true,
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    setMinimizeSidebar: (state, action: PayloadAction<boolean>) => {
      state.minimizeSidebar = action.payload;
    },
    toggleMinimizeSidebar: (state) => {
      state.minimizeSidebar = !state.minimizeSidebar;
    },
  },
});

export default sidebarSlice.reducer;
export const { toggleMinimizeSidebar, setMinimizeSidebar } =
  sidebarSlice.actions;

export const minimizeSidebarState = (state: RootState) =>
  state.sidebar.minimizeSidebar;
