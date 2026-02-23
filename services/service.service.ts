import { apiFetch } from './api';
import { ServicesPageData } from '@/types/service.types';

/** Services page — SSR, always fresh */
export async function getServicesPage(): Promise<ServicesPageData> {
    return apiFetch<ServicesPageData>('/pages/services', { revalidate: false });
}
