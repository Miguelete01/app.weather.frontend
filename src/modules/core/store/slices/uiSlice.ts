import { createSlice } from "@reduxjs/toolkit";

type uiSliceState = {
  isDrawerOpen: boolean;
}

const initialState: uiSliceState = {
  isDrawerOpen: true,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    resetUISlice: () => initialState,
    handleOpenDrawer: (state) => {
      state.isDrawerOpen = true;
    },
    handleCloseDrawer: (state) => {
      state.isDrawerOpen = false;
    },
  }
});

export const {
  resetUISlice,
  handleOpenDrawer,
  handleCloseDrawer,
} = uiSlice.actions;

export default uiSlice;
