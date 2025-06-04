import { configureStore } from '@reduxjs/toolkit';
import { exampleSlice } from './slices/exampleSlice';
import { packageSlice } from './slices/packageSlice';

const store = configureStore({
  reducer: {
    example: exampleSlice.reducer,
    package: packageSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
