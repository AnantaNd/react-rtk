/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  EXAMPLE_REQUEST,
  EXAMPLE_SUCCESS,
  EXAMPLE_FAILURE,
} from '../types/exampleType';

interface ExampleState {
  data: []; // Ganti `any` dengan tipe data yang sesuai jika tahu struktur data-nya
  status: 'idle' | 'loading' | 'success' | 'failed';
  error: string | null;
}

interface ExampleAction {
  type: string;
  payload?: any;
}

const initialState: ExampleState = {
  data: [],
  status: 'idle',
  error: null,
};

const exampleReducer = (
  state: ExampleState = initialState,
  action: ExampleAction
): ExampleState => {
  switch (action.type) {
    case EXAMPLE_REQUEST:
      return { ...state, status: 'loading', error: null };
    case EXAMPLE_SUCCESS:
      return {
        ...state,
        status: 'success',
        data: action.payload?.data,
      };
    case EXAMPLE_FAILURE:
      return { ...state, status: 'failed', error: action.payload };
    default:
      return state;
  }
};

export default exampleReducer;
