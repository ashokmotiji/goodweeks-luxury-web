import { config } from '@/lib/config';

interface FetchOptions extends RequestInit {
    /**
     * Next.js revalidation in seconds (ISR).
     * Set to `false` to disable caching entirely (SSR with no-store).
     * Set to a number for ISR revalidation interval.
     * Omit for default Next.js caching behavior.
     */
    revalidate?: number | false;
}

/**
 * Central fetch wrapper for the external API.
 *
 * - Uses native `fetch` so Next.js can control caching (ISR / SSR / SSG).
 * - Pass `revalidate: 60` for ISR.
 * - Pass `revalidate: false` for SSR (no-store).
 */
export async function apiFetch<T>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T> {
    const { revalidate, next: _next, ...fetchOptions } = options;

    const url = `${config.apiUrl}${endpoint}`;

    // Build Next.js cache options
    const nextOptions: RequestInit & { next?: { revalidate?: number } } = {
        ...fetchOptions,
        headers: {
            'Content-Type': 'application/json',
            ...fetchOptions.headers,
        },
    };

    if (revalidate === false) {
        // SSR — no caching
        nextOptions.cache = 'no-store';
    } else if (typeof revalidate === 'number') {
        // ISR — revalidate every N seconds
        nextOptions.next = { revalidate };
    }

    const response = await fetch(url, nextOptions);

    if (!response.ok) {
        console.error(
            `[API Error] ${response.status}: ${response.statusText}`,
            url
        );
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
}
