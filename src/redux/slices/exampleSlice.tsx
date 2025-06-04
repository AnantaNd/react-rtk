// ============================================
// 3. FILE: reducers/exampleReducer.ts
// ============================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ExampleState, ExampleData } from '../types/exampleType';
import { exampleAction } from '../actions/exampleAction';

const initialState: ExampleState = {
  data: null,
  loading: false,
  error: null,
  currentItem: null,
  pagination: null,
};

export const exampleSlice = createSlice({
  name: 'example',
  initialState,
  reducers: {
    // Synchronous reducers (action creators dibuat otomatis)
    resetExample: state => {
      state.data = null;
      state.loading = false;
      state.error = null;
      state.currentItem = null;
      state.pagination = null;
    },
    setExampleData: (state, action: PayloadAction<ExampleData[]>) => {
      state.data = action.payload;
    },
    setCurrentItem: (state, action: PayloadAction<ExampleData>) => {
      state.currentItem = action.payload;
    },
    clearError: state => {
      state.error = null;
    },
    updatePagination: (
      state,
      action: PayloadAction<{ page: number; limit: number; total: number }>
    ) => {
      state.pagination = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      // Handle exampleAction async thunk
      .addCase(exampleAction.pending, state => {
        // Equivalen dengan EXAMPLE_REQUEST
        state.loading = true;
        state.error = null;
      })
      .addCase(
        exampleAction.fulfilled,
        (state, action: PayloadAction<ExampleData[]>) => {
          // Equivalen dengan EXAMPLE_SUCCESS
          state.loading = false;
          state.data = action.payload;
          state.error = null;
        }
      )
      .addCase(exampleAction.rejected, (state, action) => {
        // Equivalen dengan EXAMPLE_FAILURE
        state.loading = false;
        // action.payload sudah bertype string karena rejectValue di thunk
        state.error = action.payload || 'Unknown error occurred';
      });
  },
});

// Export action creators yang dibuat otomatis oleh createSlice
export const {
  resetExample,
  setExampleData,
  setCurrentItem,
  clearError,
  updatePagination,
} = exampleSlice.actions;

// Export reducer
export default exampleSlice.reducer;
