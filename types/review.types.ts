import { PageSEO } from './page.types';

export interface Review {
    id: string;
    author: string;
    role?: string;
    company?: string;
    avatar?: string;
    rating: number;
    content: string;
    date: string;
}

export interface ReviewsPageData {
    seo: PageSEO;
    title: string;
    subtitle?: string;
    description?: string;
    reviews: Review[];
}
