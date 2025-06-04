import { createSlice } from '@reduxjs/toolkit';
import { PackagesState } from '../types/packageType';
import { getAllPackages } from '../actions/packageAction';

const initialState: PackagesState = {
  dataPackage: [],
  metaPackage: null,
  statusPackage: 'idle',
  errorPackage: null,
};

export const packageSlice = createSlice({
  name: 'packages',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Get All Packages
      .addCase(getAllPackages.pending, state => {
        state.statusPackage = 'loading';
        state.errorPackage = null;
      })
      .addCase(getAllPackages.fulfilled, (state, action) => {
        state.statusPackage = 'success';
        state.dataPackage = action.payload.data;
        state.metaPackage = action.payload.meta;
      })
      .addCase(getAllPackages.rejected, (state, action) => {
        state.statusPackage = 'failed';
        state.errorPackage = action.payload as string;
      });
  },
});

export default packageSlice.reducer;
