import { apiFetch } from './api';
import { ProductsPageData } from '@/types/product.types';

/** Products page — SSR, always fresh */
export async function getProductsPage(): Promise<ProductsPageData> {
    return apiFetch<ProductsPageData>('/pages/products', { revalidate: false });
}
