import { config } from '@/lib/config';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Extra Next.js caching options — only meaningful for GET requests. */
interface GetOptions extends RequestInit {
    /**
     * Next.js revalidation in seconds (ISR).
     * - `number`  → ISR, revalidate every N seconds.
     * - `false`   → SSR, no-store (always fresh).
     * - omitted   → Next.js default caching behaviour.
     */
    revalidate?: number | false;
}

/** Options for mutation requests (POST / PUT / PATCH / DELETE). */
type MutationOptions = Omit<RequestInit, 'method' | 'body'>;

// ---------------------------------------------------------------------------
// Core
// ---------------------------------------------------------------------------

async function request<T>(
    method: string,
    endpoint: string,
    body?: unknown,
    options: RequestInit = {},
    revalidate?: number | false
): Promise<T> {
    const url = `${config.apiUrl}${endpoint}`;
    const { next: _next, ...restOptions } = options as RequestInit & { next?: unknown };
    const nextOptions: Record<string, unknown> = {
        method,
        ...restOptions,
        headers: {
            'Content-Type': 'application/json',
            ...(restOptions.headers as Record<string, string>),
        } as HeadersInit,
        ...(body !== undefined && { body: JSON.stringify(body) }),
    };

    if (revalidate === false) {
        nextOptions.cache = 'no-store';
    } else if (typeof revalidate === 'number') {
        nextOptions.next = { revalidate };
    }

    const response = await fetch(url, nextOptions as RequestInit);

    if (!response.ok) {
        console.error(
            `[API Error] ${method} ${response.status}: ${response.statusText}`,
            url
        );
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Public helpers
// ---------------------------------------------------------------------------

/** GET — supports Next.js ISR / SSR caching via `revalidate`. */
export function apiGet<T>(endpoint: string, options: GetOptions = {}): Promise<T> {
    const { revalidate, ...rest } = options;
    return request<T>('GET', endpoint, undefined, rest, revalidate);
}

/** POST — sends `body` as JSON; no caching. */
export function apiPost<T>(endpoint: string, body?: unknown, options: MutationOptions = {}): Promise<T> {
    return request<T>('POST', endpoint, body, options);
}

/** PUT — replaces a resource. */
export function apiPut<T>(endpoint: string, body?: unknown, options: MutationOptions = {}): Promise<T> {
    return request<T>('PUT', endpoint, body, options);
}

/** PATCH — partially updates a resource. */
export function apiPatch<T>(endpoint: string, body?: unknown, options: MutationOptions = {}): Promise<T> {
    return request<T>('PATCH', endpoint, body, options);
}

/** DELETE — removes a resource. */
export function apiDelete<T>(endpoint: string, options: MutationOptions = {}): Promise<T> {
    return request<T>('DELETE', endpoint, undefined, options);
}
 