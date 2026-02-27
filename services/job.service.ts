import { apiGet } from './api';
import { JobsPageData, JobDetailPageData } from '@/types/job.types';

/** Careers page — SSR, always fresh */
export async function getCareersPage(): Promise<JobsPageData> {
    return apiGet<JobsPageData>('/pages/careers', { revalidate: false });
}

/** Job detail — SSR, always fresh */
export async function getJobBySlug(slug: string): Promise<JobDetailPageData> {
    return apiGet<JobDetailPageData>(`/jobs/${slug}`, { revalidate: false });
}
