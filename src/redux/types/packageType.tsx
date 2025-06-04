export interface Package {
  id: string;
  name: string;
  day: number;
  amount: number;
  bandwidth?: number;
  up_limit: number;
  down_limit: number;
  max_device?: number;
  description: string;
}

export interface PackageMeta {
  limit: number;
  page: number;
  next_page: number;
  previous_page: number;
  count: number;
  total_page: number;
}

export interface PackagesState {
  dataPackage: Package[];
  metaPackage: PackageMeta | null;
  statusPackage: 'idle' | 'loading' | 'success' | 'failed';
  errorPackage: string | null;
}
