// ============================================
// 2. FILE: actions/exampleActions.ts
// ============================================

import { createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '@/utils/axiosConfig';
import { ExampleData } from '../types/exampleType';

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

// Interface untuk API response
interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

// Interface untuk error response
interface ApiErrorResponse {
  response?: {
    data?: {
      message?: string;
      errors?: Record<string, string[]>;
    };
    status?: number;
  };
  message?: string;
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

// RTK otomatis membuat 3 action creators:
// - exampleAction.pending   -> 'example/exampleAction/pending'
// - exampleAction.fulfilled -> 'example/exampleAction/fulfilled'
// - exampleAction.rejected  -> 'example/exampleAction/rejected'
