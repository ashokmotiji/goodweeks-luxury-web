import { apiFetch } from './api';
import { PageData } from '@/types/page.types';

/** Home page — ISR, revalidates every 60 seconds */
export async function getHomePage(): Promise<PageData> {
    return apiFetch<PageData>('/pages/home', { revalidate: false });
}

/** About page — SSR, always fresh */
export async function getAboutPage(): Promise<PageData> {
    return apiFetch<PageData>('/pages/about', { revalidate: false });
}

/** Contact page — SSR, always fresh */
export async function getContactPage(): Promise<PageData> {
    return apiFetch<PageData>('/pages/contact', { revalidate: false });
}
