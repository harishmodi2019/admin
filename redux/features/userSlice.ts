"use client";

import { User } from "@/interfaces/user.interface"
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  currentUser: {
    access_token: string;
    token_type: string;
    refresh_token: string;
    user_info: User;
  } | null;
  isAuthorized: boolean;
  tempEmail: string;
}

const initialState: UserState = {
  currentUser: null,
  isAuthorized: false,
  tempEmail: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCurrentUser: (
      state,
      action: PayloadAction<UserState["currentUser"]>,
    ) => {
      state.currentUser = action.payload;
    },
    setIsAuthorized: (state, action: PayloadAction<boolean>) => {
      state.isAuthorized = action.payload;
    },
    setTempEmail: (state, action: PayloadAction<UserState["tempEmail"]>) => {
      state.tempEmail = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthorized = false;
    },
  },
});

export const { setCurrentUser, setIsAuthorized, setTempEmail, logout } =
  userSlice.actions;

export default userSlice.reducer;

export const isAuthorized = (state: any) => state?.user?.isAuthorized;
export const tempEmail = (state: any) => state?.user?.tempEmail;
