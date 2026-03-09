import { config } from './config';

/**
 * Build a full URL from a relative path.
 */
export function getFullUrl(path: string): string {
    const base = config.siteUrl.replace(/\/+$/, '');
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${base}${cleanPath}`;
}

/**
 * Truncate a string to a maximum length, adding an ellipsis if truncated.
 */
export function truncate(str: string, maxLength: number): string {
    if (str.length <= maxLength) return str;
    return `${str.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Format a date string into a human-readable format.
 */
export function formatDate(dateString: string): string {
    try {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    } catch {
        return dateString;
    }
}

/**
 * Format a price with currency.
 */
export function formatPrice(amount: number, currency: string): string {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
}

// active tab helper 
export function isValidTab(value: string | null): value is string {
    return ["upcoming", "completed", "cancelled", "reviews"].includes(value ?? "");
}

/**
 * Generate star rating markup helper.
 */
export function getStarRating(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    return '★'.repeat(fullStars) + (hasHalf ? '½' : '') + '☆'.repeat(emptyStars);
}

/**
 * Slugify a string for URL-safe usage.
 */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
