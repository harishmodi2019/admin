import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { UserProfile } from "@/interfaces/user.interface";

interface AccountRejectionState {
  isRejectionModalOpen: boolean;
  rejectionType: "reject" | "deactive" | "approve" | null;
  selectedUser: UserProfile | null;
  isApproveModalOpen: boolean;
}

const initialState: AccountRejectionState = {
  isRejectionModalOpen: false,
  rejectionType: null,
  selectedUser: null,
  isApproveModalOpen: false,
};

const AccountRejectionSlice = createSlice({
  name: "rejection",
  initialState,
  reducers: {
    setIsRejectionModalOpen: (state, action: PayloadAction<boolean>) => {
      state.isRejectionModalOpen = action.payload;
    },
    setRejectionType: (
      state,
      action: PayloadAction<"reject" | "deactive" | "approve">,
    ) => {
      state.rejectionType = action.payload;
    },
    setSelectedUser: (state, action: PayloadAction<UserProfile>) => {
      state.selectedUser = action.payload;
    },
  },
});

export default AccountRejectionSlice.reducer;
export const { setIsRejectionModalOpen, setRejectionType, setSelectedUser } =
  AccountRejectionSlice.actions;
export const isRejectionModalOpen = (state: RootState) =>
  state.rejection.isRejectionModalOpen;
export const getRejectionType = (state: RootState) =>
  state.rejection.rejectionType;
export const getSelectedUser = (state: RootState) =>
  state.rejection.selectedUser;
