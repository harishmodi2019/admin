"use client";

import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/userSlice";
import sidebarSlice from "./features/sidebarSlice";
import AccountActionSlice from "./features/AccountActionSlice";
import ActionSlice from "./features/ActionSlice";
import AccountRejectionSlice from "./features/AccountRejectionSlice";
import ModalDetailsSlice from "./features/ModalDetails";
import ModalSlice from "./features/ModalSlice";
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user"],
};

const rootReducer = combineReducers({
  user: userReducer,
  sidebar: sidebarSlice,
  account: AccountActionSlice,
  action: ActionSlice,
  rejection: AccountRejectionSlice,
  modalDetails: ModalDetailsSlice,
  modal: ModalSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
