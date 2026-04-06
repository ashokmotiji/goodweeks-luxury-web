import { apiGet } from '../api';
import { ApiResponse } from '@/types/dashboard/dashboard.types';

/** dashboard page — SSR, always fresh */
export async function getDashboardData(): Promise<ApiResponse> {
    return apiGet<ApiResponse>('/dashboard', { 
        revalidate: false 
    });
}
