import { PageSEO } from './page.types';

export interface Job {
    id: string;
    slug: string;
    title: string;
    department: string;
    location: string;
    type: string;
    description: string;
    requirements: string[];
    responsibilities: string[];
    salary?: string;
    image?: string;
    postedAt: string;
    closingDate?: string;
}

export interface JobsPageData {
    seo: PageSEO;
    title: string;
    subtitle?: string;
    description?: string;
    jobs: Job[];
}

export interface JobDetailPageData {
    seo: PageSEO;
    job: Job;
}
