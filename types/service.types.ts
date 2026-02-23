import { PageSEO } from './page.types';

export interface Service {
    id: string;
    title: string;
    description: string;
    icon?: string;
    image?: string;
    features?: string[];
}

export interface ServicesPageData {
    seo: PageSEO;
    title: string;
    subtitle?: string;
    description?: string;
    services: Service[];
}
