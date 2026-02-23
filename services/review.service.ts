import { apiFetch } from './api';
import { ReviewsPageData } from '@/types/review.types';

/** Reviews page — SSR, always fresh */
export async function getReviewsPage(): Promise<ReviewsPageData> {
    return apiFetch<ReviewsPageData>('/pages/reviews', { revalidate: false });
}
