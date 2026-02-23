import { Metadata } from 'next';
import { PageSEO } from '@/types/page.types';
import { config } from '@/lib/config';

/**
 * Generate Next.js Metadata from API SEO data.
 * Use this inside `generateMetadata` in page files.
 */
export function buildMetadata(seo: PageSEO, path: string = '/'): Metadata {
    const url = `${config.siteUrl}${path}`;

    return {
        title: seo.title || config.siteName,
        description: seo.description || '',
        keywords: seo.keywords,
        alternates: {
            canonical: seo.canonical || url,
        },
        openGraph: {
            title: seo.title || config.siteName,
            description: seo.description || '',
            url,
            siteName: config.siteName,
            images: seo.ogImage
                ? [{ url: seo.ogImage, width: 1200, height: 630, alt: seo.title }]
                : [],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: seo.title || config.siteName,
            description: seo.description || '',
            images: seo.ogImage ? [seo.ogImage] : [],
        },
    };
}
