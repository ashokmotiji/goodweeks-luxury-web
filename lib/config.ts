export const config = {
    apiUrl: process.env.NEXT_PUBLIC_GOODWEEKS_LUXURY_API_URL || 'https://api.luxury.goodweeks.live/api',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Company Name',
} as const;
