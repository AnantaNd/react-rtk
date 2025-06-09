import { createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '@/utils/axiosConfig';
import { ExampleData } from './exampleType';
import { ApiErrorResponse, ApiResponse } from '@/utils/interface';

// Interface untuk payload yang dikirim ke action
interface ExampleActionPayload {
  id?: string;
  filters?: {
    page?: number;
    limit?: number;
    search?: string;
  };
  formData?: {
    name: string;
    description: string;
  };
}

// Async thunk untuk EXAMPLE operation
export const exampleAction = createAsyncThunk<
  ExampleData[], // Return type
  ExampleActionPayload, // Argument type
  { rejectValue: string } // ThunkAPI config
>('example/exampleAction', async (payload, { rejectWithValue }) => {
  try {
    // Sesuaikan dengan kebutuhan API Anda
    const response = await apiClient.get<ApiResponse<ExampleData[]>>(
      '/example-endpoint'
    );
    return response.data.data;
  } catch (error) {
    const apiError = error as ApiErrorResponse;
    const errorMessage =
      apiError?.response?.data?.message ||
      apiError?.message ||
      'Error in example action';
    return rejectWithValue(errorMessage);
  }
});

// RTK  3 action creators:
// - exampleAction.pending   -> 'example/exampleAction/pending'
// - exampleAction.fulfilled -> 'example/exampleAction/fulfilled'
// - exampleAction.rejected  -> 'example/exampleAction/rejected'
