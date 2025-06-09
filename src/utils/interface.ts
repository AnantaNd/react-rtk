// Interface untuk API response
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

// Interface untuk error response
export interface ApiErrorResponse {
  response?: {
    data?: {
      message?: string;
      errors?: Record<string, string[]>;
    };
    status?: number;
  };
  message?: string;
}
