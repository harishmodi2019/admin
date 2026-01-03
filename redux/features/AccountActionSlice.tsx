import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { User } from "@/interfaces/user.interface";

interface AccountActionState {
  isAccountModalOpen: boolean;
  userData: User | null;
  actionType: string | null;
}

const initialState: AccountActionState = {
  isAccountModalOpen: false,
  userData: null,
  actionType: null,
};

const accountActionSlice = createSlice({
  name: "accountAction",
  initialState,
  reducers: {
    setIsAccountModalOpen: (
      state,
      action: PayloadAction<AccountActionState["isAccountModalOpen"]>,
    ) => {
      state.isAccountModalOpen = action.payload;
    },
    setUserData: (state, action: PayloadAction<User | null>) => {
      state.userData = action.payload;
    },

    setAccountActionType: (
      state,
      action: PayloadAction<"approve" | "reject" | null>,
    ) => {
      state.actionType = action.payload;
    },
  },
});

export default accountActionSlice.reducer;
export const { setIsAccountModalOpen, setUserData, setAccountActionType } =
  accountActionSlice.actions;

export const isAccountModalOpen = (state: RootState) =>
  state.account.isAccountModalOpen;

export const AccountModalData = (state: RootState) => state.account.userData;
export const AccountActionType = (state: RootState) => state.account.actionType;
