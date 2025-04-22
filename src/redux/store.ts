import { configureStore } from '@reduxjs/toolkit';
import exampleReducer from './reducers/exampleReducer';

const store = configureStore({
  reducer: {
    example: exampleReducer,
    // example1: exampleReducer1,
  },
});

export default store;
