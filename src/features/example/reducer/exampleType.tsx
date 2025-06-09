// ============================================
// 1. FILE: types/exampleType.ts
// ============================================

// Interface untuk data yang akan diterima
export interface ExampleData {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

// Interface untuk state
export interface ExampleState {
  data: ExampleData[] | null;
  loading: boolean;
  error: string | null;
  currentItem: ExampleData | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
  } | null;
}
