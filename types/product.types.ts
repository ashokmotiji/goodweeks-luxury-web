import { PageSEO } from './page.types';

export interface Product {
    id: string;
    name: string;
    description: string;
    image: string;
    features?: string[];
    price?: string;
    link?: string;
}

export interface ProductsPageData {
    seo: PageSEO;
    title: string;
    subtitle?: string;
    description?: string;
    products: Product[];
}
