import { createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '@/utils/axiosConfig';
import { Package, PackageMeta } from '../types/packageType';

export const getAllPackages = createAsyncThunk(
  'packages/getAll',
  async (
    { page, limit }: { page: number; limit: number },
    { rejectWithValue }
  ) => {
    try {
      const res = await apiClient.get(`/packages?page=${page}&limit=${limit}`);
      return {
        data: res.data.data as Package[],
        meta: res.data.meta as PackageMeta,
      };
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || 'Failed to fetch packages'
      );
    }
  }
);
